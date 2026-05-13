import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import { Save, ArrowLeft, Star } from 'lucide-react';

interface PostSessionProps {
  problemId: string;
  elapsedMs: number;
  targetMs: number | null;
  onCancel: () => void;
}

const formatTime = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const PostSession: React.FC<PostSessionProps> = ({ problemId, elapsedMs, targetMs, onCancel }) => {
  const navigate = useNavigate();
  const { recordSolve } = useProgressStore();
  const problem = neetcode150.find(p => p.id === problemId);

  const getInitialQScore = () => {
    if (targetMs) {
      const ratio = elapsedMs / targetMs;
      if (ratio <= 0.6) return 5;
      if (ratio < 1) return 4;
      if (ratio >= 0.95 && ratio <= 1.05) return 3;
      return 2;
    }
    return 4; // First solve, defaults to 4 as a solid baseline
  };

  const [qScore, setQScore] = useState<number>(getInitialQScore);
  const [submissionsCount, setSubmissionsCount] = useState<number>(1);

  if (!problem) return null;

  const handleSave = () => {
    recordSolve(problemId, elapsedMs, qScore, submissionsCount);
    navigate('/');
  };

  const getQScoreLabel = (score: number) => {
    switch(score) {
      case 5: return "Perfect (Significantly Faster)";
      case 4: return "Good (Faster than PB)";
      case 3: return "Average (Matched PB)";
      case 2: return "Hard (Slower / Regressed)";
      case 1: return "Failed (Needed Hints)";
      default: return "";
    }
  };

  return (
    <div className="container py-12 flex flex-col items-center justify-center min-h-[80vh] animate-fade-in">
      <div className="card w-full max-w-2xl p-12 text-center shadow-[0_0_50px_rgba(16,185,129,0.1)] border-emerald-500/20 bg-slate-900/80">
        <h2 className="text-4xl font-bold mb-8 text-emerald-400 brand-font drop-shadow-sm">Run Complete!</h2>
        
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-800/40 rounded-xl p-6 border border-white/5 shadow-inner">
            <div className="text-sm text-slate-400 uppercase tracking-widest mb-2 font-semibold">Final Time</div>
            <div className="text-4xl font-mono font-bold text-emerald-400 glow-emerald-text">{formatTime(elapsedMs)}</div>
          </div>
          <div className="bg-slate-800/40 rounded-xl p-6 border border-white/5 shadow-inner">
            <div className="text-sm text-slate-400 uppercase tracking-widest mb-2 font-semibold">Target (PB)</div>
            <div className="text-4xl font-mono font-bold text-white">{targetMs ? formatTime(targetMs) : 'N/A'}</div>
          </div>
        </div>

        <div className="mb-12 border-t border-white/10 pt-8">
          <h3 className="text-2xl font-bold mb-2 brand-font text-white">Correctness Check</h3>
          <p className="text-slate-400 mb-6">How many runs or submissions did it take on LeetCode?</p>
          <div className="flex justify-center gap-4 mb-8">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                onClick={() => setSubmissionsCount(num)}
                className={`w-14 h-14 rounded-full font-bold text-xl transition-all hover-lift ${
                  submissionsCount === num
                    ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.6)] scale-110'
                    : 'bg-slate-800 text-slate-400 border border-white/5 hover:border-white/20'
                }`}
              >
                {num}{num === 5 ? '+' : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12 border-t border-white/10 pt-8">
          <h3 className="text-2xl font-bold mb-2 brand-font text-white">Rate Your Quality</h3>
          <p className="text-slate-400 mb-6">The algorithm suggests a score of <span className="text-emerald-400 font-bold">{qScore}</span> based on your speed, but you can override it.</p>
          
          <div className="flex flex-col items-center gap-6">
            <div className="flex gap-3 justify-center w-full">
              {[1, 2, 3, 4, 5].map((score) => {
                const isSelected = qScore === score;
                // Color scaling: 1=Red, 2=Orange, 3=Yellow, 4=Emerald, 5=Blue
                let colorClass = '';
                if (score === 1) colorClass = isSelected ? 'border-red-500 text-red-400 bg-red-900/20 shadow-[0_0_20px_rgba(239,68,68,0.4)] scale-105' : 'hover:border-red-500/50 hover:text-red-400';
                else if (score === 2) colorClass = isSelected ? 'border-orange-500 text-orange-400 bg-orange-900/20 shadow-[0_0_20px_rgba(249,115,22,0.4)] scale-105' : 'hover:border-orange-500/50 hover:text-orange-400';
                else if (score === 3) colorClass = isSelected ? 'border-yellow-500 text-yellow-400 bg-yellow-900/20 shadow-[0_0_20px_rgba(234,179,8,0.4)] scale-105' : 'hover:border-yellow-500/50 hover:text-yellow-400';
                else if (score === 4) colorClass = isSelected ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20 shadow-[0_0_20px_rgba(16,185,129,0.4)] scale-105' : 'hover:border-emerald-500/50 hover:text-emerald-400';
                else if (score === 5) colorClass = isSelected ? 'border-blue-500 text-blue-400 bg-blue-900/20 shadow-[0_0_20px_rgba(59,130,246,0.4)] scale-105' : 'hover:border-blue-500/50 hover:text-blue-400';

                return (
                  <button
                    key={score}
                    onClick={() => setQScore(score)}
                    className={`flex-1 max-w-[90px] py-6 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border-2 ${isSelected ? colorClass : `border-white/5 bg-slate-800/40 text-slate-500 ${colorClass}`}`}
                  >
                    <Star size={24} className={isSelected ? 'fill-current' : ''} />
                    <span className="font-bold mt-2 text-lg">{score}</span>
                  </button>
                );
              })}
            </div>
            <div className="text-xl font-semibold text-white h-8 flex items-center justify-center">
              {getQScoreLabel(qScore)}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-12">
          <button className="text-slate-400 hover:text-white flex items-center gap-2 font-semibold transition-colors" onClick={onCancel}>
            <ArrowLeft size={20} /> Resume Timer
          </button>
          <button className="btn-primary py-4 px-10 text-xl flex items-center gap-3 shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:-translate-y-1" onClick={handleSave}>
            <Save size={24} /> Save Progress
          </button>
        </div>
      </div>
    </div>
  );
};
