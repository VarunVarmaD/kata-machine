import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { addDays, startOfDay, differenceInCalendarDays, isAfter, parseISO, isValid, isToday } from 'date-fns';
import { supabase } from '../lib/supabase';
import type { DatabaseProgress } from '../lib/supabase';
import { calculateNewElo, CATEGORY_BASE_ELO } from '../data/eloConstants';
import { neetcode150 } from '../data/neetcode150';

export type ProblemProgress = {
  problemId: string;
  baselineTimeMs: number | null; // T_b
  lastTimeMs: number | null;     // T_c
  easinessFactor: number;        // EF (default 2.5)
  intervalDays: number;          // I (default 0)
  repetitionCount: number;       // n (default 0)
  nextReviewDate: string;        // ISO Date String
  lastSolvedDate?: string;       // ISO Date String for checking daily completion
  lastQualityScore?: number;     // q (1-5)
  lastSubmissionsCount?: number; // correctness proxy
  isActive: boolean;             // false until solved once
};

type ProgressState = {
  progress: Record<string, ProblemProgress>;
  isInitialized: boolean;
  
  // New user state
  eloRatings: Record<string, number>;
  dailyGoal: number; // 1, 3, or 5
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  streakFreezeCount: number;
  hasCompletedOnboarding: boolean;

  fetchProgress: () => Promise<void>;
  recordSolve: (problemId: string, timeMs: number, manualQuality?: number, submissionsCount?: number) => Promise<void>;
  markInactive: (problemId: string) => Promise<void>; // For debugging/resetting
  clearProgress: () => void;
  setOnboardingData: (skillLevel: number, dailyGoal: number) => void;
  claimStreakFreeze: () => void;
  useStreakFreeze: () => boolean;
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
      eloRatings: {},
      dailyGoal: 3,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      streakFreezeCount: 0,
      hasCompletedOnboarding: false,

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

      recordSolve: async (problemId, timeMs, manualQuality, submissionsCount = 1) => {
        let updatedProblem: ProblemProgress | null = null;
        let newEloRatings: Record<string, number> | null = null;
        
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
              lastSolvedDate: new Date().toISOString(),
              lastQualityScore: manualQuality ?? 4,
              lastSubmissionsCount: submissionsCount,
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
              lastSolvedDate: new Date().toISOString(),
              lastQualityScore: q,
              lastSubmissionsCount: submissionsCount,
            };
          }

          // Streak Logic
          const todayStr = startOfDay(new Date()).toISOString();
          let newCurrentStreak = state.currentStreak;
          let newLongestStreak = state.longestStreak;
          let newLastActiveDate = state.lastActiveDate;

          if (state.lastActiveDate !== todayStr) {
            if (!state.lastActiveDate) {
              newCurrentStreak = 1;
            } else {
              const diff = differenceInCalendarDays(new Date(todayStr), new Date(state.lastActiveDate));
              if (diff === 1) {
                newCurrentStreak += 1;
              } else if (diff > 1) {
                // Streak broken, freeze logic would be checked elsewhere ideally, but let's assume it broke
                // We'll handle freeze actively in useStreakFreeze
                newCurrentStreak = 1; 
              }
            }
            newLongestStreak = Math.max(newLongestStreak, newCurrentStreak);
            newLastActiveDate = todayStr;
          }

          // ELO Logic
          const problemDef = neetcode150.find((p) => p.id === problemId);
          newEloRatings = { ...state.eloRatings };
          
          if (problemDef) {
            const category = problemDef.category;
            const currentElo = state.eloRatings[category] || 1200; // fallback
            const problemElo = CATEGORY_BASE_ELO[category] || 1200;
            const q = manualQuality !== undefined ? manualQuality : calculateQuality(current.baselineTimeMs || timeMs, timeMs);
            const nextElo = calculateNewElo(currentElo, problemElo, q, submissionsCount);
            newEloRatings[category] = nextElo;
          }

          return {
            progress: {
              ...state.progress,
              [problemId]: updatedProblem,
            },
            eloRatings: newEloRatings || state.eloRatings,
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            lastActiveDate: newLastActiveDate,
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

      clearProgress: () => set({ progress: {}, isInitialized: false, hasCompletedOnboarding: false }),

      setOnboardingData: (skillLevel: number, dailyGoal: number) => {
        set(() => {
          const initialElos: Record<string, number> = {};
          // Initialize all categories from neetcode150 to the skillLevel
          neetcode150.forEach(p => {
            if (!initialElos[p.category]) {
              initialElos[p.category] = skillLevel;
            }
          });
          return {
            hasCompletedOnboarding: true,
            dailyGoal,
            eloRatings: initialElos
          };
        });
      },

      claimStreakFreeze: () => {
        set((state) => ({ streakFreezeCount: state.streakFreezeCount + 1 }));
      },

      useStreakFreeze: () => {
        let used = false;
        set((state) => {
          if (state.streakFreezeCount > 0) {
            used = true;
            return { streakFreezeCount: state.streakFreezeCount - 1 };
          }
          return state;
        });
        return used;
      },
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

/** Local calendar day for an ISO timestamp (SM-2 due dates are compared by calendar day). */
const reviewCalendarDay = (iso: string): Date => {
  const parsed = parseISO(iso);
  const base = isValid(parsed) ? parsed : new Date(iso);
  return startOfDay(base);
};

/** Active problems whose next review is today or earlier (local timezone). */
export const useDueProblems = () => {
  const activeProblems = useActiveProblems();
  const todayStart = startOfDay(new Date());

  return activeProblems.filter((p) => {
    const reviewDay = reviewCalendarDay(p.nextReviewDate);
    return !isAfter(reviewDay, todayStart);
  });
};

/** Active problems solved at least once today (local calendar). */
export const useCompletedTodayProblems = () => {
  const activeProblems = useActiveProblems();
  return activeProblems.filter((p) => {
    if (!p.lastSolvedDate) return false;
    const solved = parseISO(p.lastSolvedDate);
    if (!isValid(solved)) return isToday(new Date(p.lastSolvedDate));
    return isToday(solved);
  });
};
