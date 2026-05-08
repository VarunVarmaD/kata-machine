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

  if (!problem) return null;

  const handleSave = () => {
    recordSolve(problemId, elapsedMs, qScore);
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
    <div className="container py-12 flex flex-col items-center justify-center min-h-[80vh]">
      <div className="card w-full max-w-2xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-8">Run Complete!</h2>
        
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-secondary uppercase tracking-wider mb-2">Final Time</div>
            <div className="text-4xl font-mono font-bold text-accent">{formatTime(elapsedMs)}</div>
          </div>
          <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-secondary uppercase tracking-wider mb-2">Target (PB)</div>
            <div className="text-4xl font-mono font-bold text-white">{targetMs ? formatTime(targetMs) : 'N/A'}</div>
          </div>
        </div>

        <div className="mb-12 border-t border-slate-700 pt-8">
          <h3 className="text-xl font-bold mb-2">Rate Your Quality</h3>
          <p className="text-secondary mb-6">The algorithm suggests a score of {qScore} based on your speed, but you can override it if you feel you struggled.</p>
          
          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  onClick={() => setQScore(score)}
                  className={`p-4 rounded-xl flex flex-col items-center justify-center transition-all ${
                    qScore === score 
                      ? 'bg-accent-bg border-2 border-accent-primary text-accent' 
                      : 'bg-slate-900 border-2 border-slate-700 text-secondary hover:border-slate-500 hover:text-white'
                  }`}
                  style={{ width: '80px', height: '80px' }}
                >
                  <Star size={24} className={qScore >= score ? 'fill-current' : ''} />
                  <span className="font-bold mt-2">{score}</span>
                </button>
              ))}
            </div>
            <div className="text-lg font-semibold text-accent h-6">
              {getQScoreLabel(qScore)}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-8">
          <button className="text-secondary hover:text-white flex items-center gap-2" onClick={onCancel}>
            <ArrowLeft size={20} /> Resume Timer
          </button>
          <button className="btn-primary py-3 px-8 text-lg flex items-center gap-2" onClick={handleSave}>
            <Save size={20} /> Save Progress
          </button>
        </div>
      </div>
    </div>
  );
};
