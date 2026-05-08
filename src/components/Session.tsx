import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useProgressStore } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import { Play, Trophy, Target, Pause } from 'lucide-react';
import { PostSession } from './PostSession';

const formatTime = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const Session: React.FC = () => {
  const { problemId } = useParams<{ problemId: string }>();
  const { progress } = useProgressStore();
  
  const problem = neetcode150.find(p => p.id === problemId);
  const pStatus = problemId ? progress[problemId] : null;

  const [isReady, setIsReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning) {
      const startTime = Date.now() - elapsedMs;
      interval = setInterval(() => {
        setElapsedMs(Date.now() - startTime);
      }, 100); // 100ms for slightly smoother but not overly expensive updates
    }
    return () => clearInterval(interval);
  }, [isRunning, elapsedMs]);

  if (!problem) {
    return <div className="container py-12 text-center text-xl">Problem not found.</div>;
  }

  // Calculate Ghost Timer / PB
  let targetMs: number | null = null;
  if (pStatus?.isActive && pStatus.lastTimeMs) {
    // Race against your last time, or baseline if no last time
    targetMs = Math.min(pStatus.lastTimeMs, pStatus.baselineTimeMs || Infinity);
    if (targetMs === Infinity) targetMs = null;
  }

  const handlePrepare = () => setIsReady(true);
  
  const handleSolveNow = () => {
    setIsRunning(true);
    window.open(problem.url, '_blank');
  };

  const handlePause = () => setIsRunning(false);
  const handleResume = () => setIsRunning(true);

  const handleStop = () => {
    setIsRunning(false);
    setIsFinished(true);
  };

  const handleDiscard = () => {
    setIsRunning(false);
    setElapsedMs(0);
    setIsReady(false);
  };

  const isBehindGhost = targetMs ? elapsedMs > targetMs : false;

  if (isFinished) {
    return <PostSession problemId={problem.id} elapsedMs={elapsedMs} targetMs={targetMs} onCancel={() => setIsFinished(false)} />;
  }

  return (
    <div className="container py-12 flex flex-col items-center justify-center min-h-[80vh]">
      <div className="text-center mb-12">
        <div className="text-accent text-sm font-bold uppercase tracking-widest mb-2">{problem.category}</div>
        <h1 className="text-5xl font-bold">{problem.name}</h1>
      </div>

      {(isRunning || (elapsedMs > 0 && !isRunning)) && (
        <div className="mb-6 p-4 bg-accent-bg border border-accent-primary text-accent rounded-lg text-center max-w-2xl w-full">
          <strong>Remember:</strong> Pause the timer immediately after finishing, or if taking a break!
        </div>
      )}

      <div className="card w-full max-w-2xl text-center py-16 px-8 relative" style={{ borderColor: isRunning ? 'var(--accent-primary)' : 'var(--border-color)', transition: 'border-color 0.3s' }}>
        
        {/* The Big Timer */}
        <div className={`text-8xl font-mono font-bold mb-8 transition-colors ${isRunning ? 'text-accent' : 'text-primary'} ${isBehindGhost && isRunning ? 'text-red-400' : ''}`}>
          {formatTime(elapsedMs)}
        </div>

        {/* Ghost Timer / Stats */}
        <div className="flex justify-center gap-12 mb-12 text-lg text-secondary">
          {targetMs && (
            <div className="flex flex-col items-center gap-2">
              <span className="flex items-center gap-2"><Trophy size={20} className="text-yellow-500" /> Personal Best</span>
              <span className="font-mono text-xl font-bold text-white">{formatTime(targetMs)}</span>
            </div>
          )}
          <div className="flex flex-col items-center gap-2">
            <span className="flex items-center gap-2"><Target size={20} className="text-blue-400" /> Current Pace</span>
            <span className={`font-mono text-xl font-bold ${isBehindGhost ? 'text-red-400' : 'text-accent'}`}>
              {targetMs ? (isBehindGhost ? '+' + formatTime(elapsedMs - targetMs) : '-' + formatTime(targetMs - elapsedMs)) : 'N/A'}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-6">
          {!isReady && elapsedMs === 0 ? (
            <button className="btn-primary py-4 px-12 text-2xl flex items-center gap-3 w-full justify-center max-w-md" onClick={handlePrepare}>
              <Play size={28} /> Prepare Session
            </button>
          ) : isReady && elapsedMs === 0 && !isRunning ? (
            <button className="btn-primary py-4 px-12 text-2xl flex items-center gap-3 w-full justify-center max-w-md" onClick={handleSolveNow}>
              <Play size={28} /> Solve on LeetCode
            </button>
          ) : isRunning ? (
            <>
              <button className="btn-secondary py-4 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors" onClick={handlePause}>
                <Pause size={24} /> Pause Timer
              </button>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded py-4 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors" onClick={handleStop}>
                <Target size={24} /> Complete Run
              </button>
            </>
          ) : !isRunning && elapsedMs > 0 ? (
            <>
              <button className="btn-primary py-4 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors" onClick={handleResume}>
                <Play size={24} /> Resume Timer
              </button>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded py-4 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors" onClick={handleStop}>
                <Target size={24} /> Complete Run
              </button>
            </>
          ) : null}
        </div>
      </div>
      
      {!isRunning && elapsedMs > 0 && (
         <button className="mt-8 text-red-400 hover:text-red-300 font-semibold transition-colors" onClick={handleDiscard}>
           Discard Run & Try Again
         </button>
      )}
    </div>
  );
};
