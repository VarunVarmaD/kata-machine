import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore, useActiveProblems } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import type { Problem } from '../data/neetcode150';
import { Play, CheckCircle, Trophy } from 'lucide-react';

export const Library: React.FC = () => {
  const navigate = useNavigate();
  const { progress, eloRatings } = useProgressStore();
  const activeProblems = useActiveProblems();

  const handleStartSession = (problemId: string) => {
    navigate(`/session/${problemId}`);
  };

  const activeCount = activeProblems.length;
  const totalCount = neetcode150.length;

  // Group problems by category preserving original order
  const categories: { name: string; problems: Problem[] }[] = [];
  const categoryMap = new Map<string, Problem[]>();
  
  neetcode150.forEach(problem => {
    if (!categoryMap.has(problem.category)) {
      const arr: Problem[] = [];
      categoryMap.set(problem.category, arr);
      categories.push({ name: problem.category, problems: arr });
    }
    categoryMap.get(problem.category)!.push(problem);
  });

  return (
    <div className="container py-12 animate-fade-in">
      <header className="mb-16 flex flex-col md:flex-row md:justify-between items-start md:items-end border-b border-white/10 pb-8 gap-6">
        <div>
          <h1 className="text-5xl font-bold mb-4 brand-font text-white drop-shadow-sm">Mastery Heatmap</h1>
          <p className="text-xl text-slate-400">Browse all 150 patterns and track your localized ELO.</p>
        </div>
        <div className="card text-center min-w-[200px] border-emerald-500/20 bg-emerald-900/10 shadow-[0_0_30px_rgba(16,185,129,0.1)] py-6">
          <div className="text-5xl font-bold mb-2 text-emerald-400 brand-font">{activeCount} / {totalCount}</div>
          <div className="text-sm text-emerald-500/70 uppercase tracking-widest font-bold">Active Patterns</div>
        </div>
      </header>

      <div className="space-y-16">
        {categories.map((category, index) => {
          const categoryActiveCount = category.problems.filter(p => progress[p.id]?.isActive).length;
          const categoryTotalCount = category.problems.length;
          const currentElo = eloRatings?.[category.name] || 1200;
          
          return (
            <section key={category.name} className="relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 px-2 gap-4">
                <h2 className="text-3xl font-bold flex items-center gap-4 brand-font text-white">
                  <div className="flex items-center">
                    <span className="text-emerald-400/50 mr-4 font-mono text-xl">{String(index + 1).padStart(2, '0')}</span> 
                    {category.name}
                  </div>
                  <div className="flex items-center gap-2 text-sm bg-slate-900/80 px-4 py-1.5 rounded-full border border-white/10 shadow-inner">
                    <Trophy size={16} className="text-yellow-500" />
                    <span className="font-mono font-bold text-white tracking-wide">{Math.round(currentElo)} ELO</span>
                  </div>
                </h2>
                <div className="text-sm font-bold text-slate-400 py-1.5 px-4 rounded-full border border-white/5 bg-slate-800/40 tracking-wider">
                  {categoryActiveCount} / {categoryTotalCount} Active
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {category.problems.map((problem) => {
                  const pStatus = progress[problem.id];
                  const isActive = pStatus?.isActive;

                  return (
                    <div 
                      key={problem.id} 
                      className={`card p-5 flex items-center justify-between gap-4 transition-all hover-lift ${isActive ? 'bg-slate-800/40 border-white/10' : 'bg-slate-900/30 border-white/5 opacity-80 hover:opacity-100'}`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          {isActive ? (
                            <span className="badge active flex items-center gap-1">
                              <CheckCircle size={12} /> Active
                            </span>
                          ) : (
                            <span className="badge border border-white/5">Inactive</span>
                          )}
                          {isActive && pStatus.baselineTimeMs && (
                            <span className="font-mono text-xs text-slate-500 font-bold tracking-wider">
                              REP: {pStatus.repetitionCount} | EF: {pStatus.easinessFactor.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <button 
                          onClick={() => handleStartSession(problem.id)}
                          className="font-bold text-xl text-white hover:text-emerald-400 transition-colors truncate w-full text-left brand-font"
                        >
                          {problem.name}
                        </button>
                      </div>
                      <button 
                        className={`py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${isActive ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-slate-900' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                        onClick={() => handleStartSession(problem.id)}
                        title={isActive ? "Practice" : "Start Tracking"}
                      >
                        <Play size={20} fill={isActive ? "currentColor" : "none"} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
