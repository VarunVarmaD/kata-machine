import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { addDays, isBefore, startOfDay } from 'date-fns';
import { supabase } from '../lib/supabase';
import type { DatabaseProgress } from '../lib/supabase';

export type ProblemProgress = {
  problemId: string;
  baselineTimeMs: number | null; // T_b
  lastTimeMs: number | null;     // T_c
  easinessFactor: number;        // EF (default 2.5)
  intervalDays: number;          // I (default 0)
  repetitionCount: number;       // n (default 0)
  nextReviewDate: string;        // ISO Date String
  lastQualityScore?: number;     // q (1-5)
  isActive: boolean;             // false until solved once
};

type ProgressState = {
  progress: Record<string, ProblemProgress>;
  isInitialized: boolean;
  fetchProgress: () => Promise<void>;
  recordSolve: (problemId: string, timeMs: number, manualQuality?: number) => Promise<void>;
  markInactive: (problemId: string) => Promise<void>; // For debugging/resetting
  clearProgress: () => void;
};

const calculateQuality = (baselineMs: number, currentMs: number): number => {
  const ratio = currentMs / baselineMs;
  if (ratio <= 0.6) return 5; // Significant improvement
  if (ratio < 1) return 4;    // Faster
  if (ratio >= 0.95 && ratio <= 1.05) return 3; // Approx same
  return 2; // Slower
};

// Helper to convert from camelCase to snake_case for Supabase
const toDbProgress = (p: ProblemProgress): DatabaseProgress => ({
  problem_id: p.problemId,
  baseline_time_ms: p.baselineTimeMs,
  last_time_ms: p.lastTimeMs,
  easiness_factor: p.easinessFactor,
  interval_days: p.intervalDays,
  repetition_count: p.repetitionCount,
  next_review_date: p.nextReviewDate,
  last_quality_score: p.lastQualityScore ?? null,
  is_active: p.isActive,
});

// Helper to convert from snake_case to camelCase for local state
const fromDbProgress = (db: DatabaseProgress): ProblemProgress => ({
  problemId: db.problem_id,
  baselineTimeMs: db.baseline_time_ms,
  lastTimeMs: db.last_time_ms,
  easinessFactor: db.easiness_factor,
  intervalDays: db.interval_days,
  repetitionCount: db.repetition_count,
  nextReviewDate: db.next_review_date,
  lastQualityScore: db.last_quality_score ?? undefined,
  isActive: db.is_active,
});

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      progress: {},
      isInitialized: false,

      fetchProgress: async () => {
        // If Supabase is configured, fetch from it
        if (!import.meta.env.VITE_SUPABASE_URL) return;
        
        try {
          const { data, error } = await supabase.from('progress').select('*');
          if (error) throw error;
          
          if (data) {
            const newProgress: Record<string, ProblemProgress> = {};
            data.forEach((row: DatabaseProgress) => {
              newProgress[row.problem_id] = fromDbProgress(row);
            });
            set({ progress: newProgress, isInitialized: true });
          }
        } catch (error) {
          console.error('Error fetching progress from Supabase:', error);
        }
      },

      recordSolve: async (problemId, timeMs, manualQuality) => {
        let updatedProblem: ProblemProgress | null = null;
        
        set((state) => {
          const current = state.progress[problemId] || {
            problemId,
            baselineTimeMs: null,
            lastTimeMs: null,
            easinessFactor: 2.5,
            intervalDays: 0,
            repetitionCount: 0,
            nextReviewDate: new Date().toISOString(),
            isActive: false,
          };

          const isFirstSolve = !current.isActive || current.baselineTimeMs === null;

          if (isFirstSolve) {
            // First time solving - set baseline and make active
            updatedProblem = {
              ...current,
              baselineTimeMs: timeMs,
              lastTimeMs: timeMs,
              easinessFactor: 2.5,
              intervalDays: 1, // Review again tomorrow initially
              repetitionCount: 1,
              nextReviewDate: addDays(new Date(), 1).toISOString(),
              isActive: true,
            };
          } else {
            // Subsequent solves
            const baseline = current.baselineTimeMs!;
            const q = manualQuality !== undefined ? manualQuality : calculateQuality(baseline, timeMs);

            // SM-2 Algorithm update
            let nextEF = current.easinessFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
            if (nextEF < 1.3) nextEF = 1.3;

            let nextInterval: number;
            let nextN = current.repetitionCount;

            if (q < 3) {
              // Failed/Regressed
              nextN = 0;
              nextInterval = 1;
            } else {
              // Succeeded
              if (current.repetitionCount === 0) {
                nextInterval = 1;
              } else if (current.repetitionCount === 1) {
                nextInterval = 6;
              } else {
                nextInterval = Math.round(current.intervalDays * nextEF);
              }
              nextN += 1;
            }

            updatedProblem = {
              ...current,
              lastTimeMs: timeMs,
              easinessFactor: nextEF,
              intervalDays: nextInterval,
              repetitionCount: nextN,
              nextReviewDate: addDays(new Date(), nextInterval).toISOString(),
              lastQualityScore: q,
            };
          }

          return {
            progress: {
              ...state.progress,
              [problemId]: updatedProblem,
            },
          };
        });

        // Sync to Supabase in the background
        if (import.meta.env.VITE_SUPABASE_URL && updatedProblem) {
          try {
            const { error } = await supabase.from('progress').upsert(toDbProgress(updatedProblem));
            if (error) throw error;
          } catch (err) {
            console.error('Error syncing progress to Supabase:', err);
          }
        }
      },

      markInactive: async (problemId) => {
        set((state) => {
          const newProgress = { ...state.progress };
          delete newProgress[problemId];
          return { progress: newProgress };
        });

        if (import.meta.env.VITE_SUPABASE_URL) {
          try {
            const { error } = await supabase.from('progress').delete().eq('problem_id', problemId);
            if (error) throw error;
          } catch (err) {
            console.error('Error deleting progress from Supabase:', err);
          }
        }
      },

      clearProgress: () => set({ progress: {}, isInitialized: false }),
    }),
    {
      name: 'kata-progress', // Kept LocalStorage as fallback
    }
  )
);

// Selectors
export const useActiveProblems = () => {
  const progress = useProgressStore((state) => state.progress);
  return Object.values(progress).filter((p) => p.isActive);
};

export const useDueProblems = () => {
  const activeProblems = useActiveProblems();
  const today = startOfDay(new Date());
  
  return activeProblems.filter((p) => {
    return isBefore(new Date(p.nextReviewDate), addDays(today, 1));
  });
};
