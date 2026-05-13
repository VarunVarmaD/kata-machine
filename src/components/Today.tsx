import React, { useLayoutEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore, useDueProblems, useCompletedTodayProblems } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import { Play, CheckCircle, Clock, Sparkles } from 'lucide-react';
import { format, formatDistanceToNow, isBefore, parseISO, startOfDay, isValid } from 'date-fns';
import { ProgressRings } from './ProgressRings';

const workloadStorageKey = (dayKey: string) => `kata-today-workload:${dayKey}`;

export const Today: React.FC = () => {
  const navigate = useNavigate();
  const dueProblems = useDueProblems();
  const completedTodayList = useCompletedTodayProblems();
  const { dailyGoal, currentStreak, streakFreezeCount } = useProgressStore();
  
  const [isRevealed, setIsRevealed] = useState(false);

  const dayKey = format(startOfDay(new Date()), 'yyyy-MM-dd');
  const dueNow = dueProblems.length;

  const [dueInitial, setDueInitial] = useState(dueNow);

  useLayoutEffect(() => {
    const key = workloadStorageKey(dayKey);
    let storedInitial = 0;
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as { dueInitial?: number };
        if (typeof parsed.dueInitial === 'number' && Number.isFinite(parsed.dueInitial)) {
          storedInitial = parsed.dueInitial;
        }
      }
    } catch {
      /* ignore corrupt storage */
    }
    const nextInitial = Math.max(storedInitial, dueNow);
    try {
      sessionStorage.setItem(key, JSON.stringify({ dueInitial: nextInitial }));
    } catch {
      /* private mode */
    }
    setDueInitial(nextInitial);
  }, [dayKey, dueNow]);

  const completedTodayCount = completedTodayList.length;

  const dueCleared = Math.max(0, dueInitial - dueNow);
  const dueRatio = dueInitial === 0 ? 1 : Math.min(1, dueCleared / dueInitial);
  const goalRatio = dailyGoal > 0 ? Math.min(1, completedTodayCount / dailyGoal) : 1;
  const memoryScore = Math.min(dueRatio, goalRatio);

  const pbsToday = completedTodayList.filter((p) => (p.lastQualityScore ?? 0) >= 4).length;
  const velocityScore = completedTodayCount > 0 ? pbsToday / completedTodayCount : 0;

  const correctnessTotal = completedTodayList.reduce((acc, p) => {
    const subs = p.lastSubmissionsCount ?? 1;
    if (subs === 1) return acc + 1;
    if (subs === 2) return acc + 0.5;
    return acc;
  }, 0);
  const correctnessScore = completedTodayCount > 0 ? correctnessTotal / completedTodayCount : 0;

  const handleStartSession = (problemId: string) => {
    navigate(`/session/${problemId}`);
  };

  const dueCount = dueProblems.length;
  const isAllDone = dueCount === 0 && completedTodayCount >= dailyGoal;

  return (
    <div className="container py-12 max-w-5xl animate-fade-in relative">
      <header className="mb-16 text-center flex flex-col items-center">
        <div className="flex gap-8 md:gap-16 items-center justify-center mb-10 w-full max-w-3xl">
          
          {/* Streak Card */}
          <div className="card p-6 flex flex-col items-center justify-center flex-1 max-w-[200px] border-emerald-500/20 bg-gradient-to-b from-slate-900/80 to-emerald-900/10 hover:border-emerald-500/40">
            <div className="text-5xl font-bold text-emerald-400 brand-font drop-shadow-md mb-2">{currentStreak}</div>
            <div className="text-xs uppercase font-bold tracking-widest text-emerald-500/70">Day Streak</div>
          </div>

          {/* Progress Rings — memory = SM-2 queue cleared ∩ daily goal; velocity/correctness = today’s sessions */}
          <div className="relative hover-lift">
            <ProgressRings
              memoryScore={memoryScore}
              velocityScore={velocityScore}
              correctnessScore={correctnessScore}
              size={220}
            >
              <div className="text-center px-2 pointer-events-none">
                <div className="text-3xl font-bold brand-font text-white tabular-nums">{Math.round(memoryScore * 100)}%</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mt-1">Memory</div>
              </div>
            </ProgressRings>
          </div>

          {/* Freeze Card */}
          <div className="card p-6 flex flex-col items-center justify-center flex-1 max-w-[200px] border-blue-500/20 bg-gradient-to-b from-slate-900/80 to-blue-900/10 hover:border-blue-500/40">
            <div className="text-5xl font-bold text-blue-400 brand-font drop-shadow-md mb-2">{streakFreezeCount}</div>
            <div className="text-xs uppercase font-bold tracking-widest text-blue-500/70">Freezes</div>
          </div>
        </div>

        <h1 className="text-5xl font-bold mb-4 brand-font drop-shadow-sm">Today's Workout</h1>
        <p className="text-xl text-slate-400 font-medium">
          {isAllDone
            ? 'Rings closed. You are an absolute machine.'
            : `Reviews ${dueCleared}/${dueInitial} cleared · Goal ${completedTodayCount}/${dailyGoal}`}
        </p>
        {!isAllDone && (
          <p className="text-sm text-slate-500 mt-3 max-w-xl mx-auto leading-relaxed">
            Memory ring closes when your SM-2 queue for the day is cleared and you hit your daily goal.
            Green = quality (q ≥ 4 today). Blue = first-try-ish submissions on runs from today.
          </p>
        )}
      </header>

      {isAllDone && (
        <div className="card flex flex-col items-center text-center py-16 border-emerald-500/30 bg-emerald-900/10 mb-8 animate-fade-in glow-emerald transform hover:scale-[1.01] transition-transform">
          <CheckCircle className="text-emerald-400 mb-6 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]" size={64} />
          <h2 className="text-4xl brand-font font-bold mb-3 text-white">Mastery Achieved</h2>
          <p className="text-slate-400 text-lg">Great job staying consistent. See you tomorrow.</p>
        </div>
      )}

      {!isAllDone && !isRevealed && (
        <div className="text-center py-16">
          <button 
            onClick={() => setIsRevealed(true)}
            className="group relative inline-flex items-center justify-center px-12 py-6 text-2xl font-bold text-slate-900 bg-emerald-400 rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(52,211,153,0.4)]"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-300 to-emerald-500 transition-all opacity-0 group-hover:opacity-100"></div>
            <div className="relative flex items-center gap-4">
              <Sparkles size={28} className="animate-pulse" /> Reveal Today's Katas
            </div>
          </button>
        </div>
      )}

      {(!isAllDone && isRevealed) && (
        <div className="grid grid-cols-1 gap-6 animate-fade-in">
          {dueProblems.length > 0 ? (
            dueProblems.map((p, idx) => {
              const problem = neetcode150.find(n => n.id === p.problemId);
              if (!problem) return null;
              
              return (
                <div key={p.problemId} className="card flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-emerald-500/50 hover-lift bg-slate-900/40 p-6" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div>
                    <div className="badge mb-4">
                      {problem.category}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 brand-font text-white">{problem.name}</h3>
                    <div className="text-slate-400 flex items-center gap-3 font-mono text-sm flex-wrap">
                      <span className="flex items-center gap-2">
                        <Clock size={16} className="text-blue-400" />
                        {(() => {
                          const d = parseISO(p.nextReviewDate);
                          if (!isValid(d)) return `Review ${p.nextReviewDate}`;
                          const reviewDay = startOfDay(d);
                          const todayStart = startOfDay(new Date());
                          const pastDay = isBefore(reviewDay, todayStart);
                          return pastDay
                            ? `Past due · ${formatDistanceToNow(d, { addSuffix: true })}`
                            : `Due · ${formatDistanceToNow(d, { addSuffix: true })}`;
                        })()}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-emerald-400 flex items-center gap-1"><Sparkles size={14}/> Rep {p.repetitionCount}</span>
                    </div>
                  </div>
                  <button 
                    className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-3 whitespace-nowrap shadow-[0_4px_20px_rgba(16,185,129,0.2)]"
                    onClick={() => handleStartSession(problem.id)}
                  >
                    <Play size={20} fill="currentColor" /> Engage
                  </button>
                </div>
              );
            })
          ) : (
            <div className="card text-center text-slate-400 py-16 border-white/5 border-dashed bg-slate-900/30">
              <p className="text-xl mb-3 brand-font text-white">No active patterns are due for review.</p>
              <p className="mb-8">Head over to the Library to pull new Katas and hit your daily goal!</p>
              <button onClick={() => navigate('/library')} className="btn-secondary py-3 px-8 text-white">
                Open Library
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
