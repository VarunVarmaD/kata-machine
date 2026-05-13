import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useParams } from 'react-router-dom';
import { useProgressStore } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import { Play, Trophy, Target, Pause, Sparkles } from 'lucide-react';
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
    <div className="container py-12 min-h-[80vh] animate-fade-in relative">
      <div className="text-center mb-16 relative">
        {isRunning && (
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center justify-center gap-3 text-emerald-400 animate-pulse font-bold tracking-widest text-sm uppercase glow-emerald-text">
            <Sparkles size={16} /> Closure Loop Active
          </div>
        )}
        <div className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-3 brand-font">{problem.category}</div>
        <h1 className="text-6xl font-bold brand-font text-white drop-shadow-md">{problem.name}</h1>
      </div>

      <div className="flex flex-col xl:flex-row gap-12 items-center xl:items-start justify-center">
        
        {/* Description Panel */}
        {problem.description && (
          <div className="card flex-1 w-full max-h-[600px] overflow-y-auto border-white/5 bg-slate-900/60 custom-scrollbar">
            <h2 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4 brand-font text-white">Problem Description</h2>
            <div className="prose">
              <ReactMarkdown>
                {problem.description}
              </ReactMarkdown>
            </div>
          </div>
        )}

        {/* Timer Panel */}
        <div className="flex-1 w-full max-w-2xl flex flex-col items-center">
          {(isRunning || (elapsedMs > 0 && !isRunning)) && (
            <div className="mb-8 p-4 bg-emerald-900/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-center w-full shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <strong>Focus Mode:</strong> Pause the timer immediately after finishing, or if taking a break!
            </div>
          )}

          <div className={`card w-full text-center py-20 px-8 relative transition-all duration-500 border-white/5 ${isRunning ? 'glow-emerald bg-slate-900/80 shadow-[0_0_50px_rgba(16,185,129,0.2)]' : 'bg-slate-900/60'}`}>
            
            {/* The Big Timer */}
            <div className={`text-[7rem] leading-none font-mono font-bold mb-10 transition-colors ${isRunning ? (isBehindGhost ? 'text-red-400 glow-red-text drop-shadow-[0_0_20px_rgba(248,113,113,0.5)]' : 'text-emerald-400 glow-emerald-text drop-shadow-[0_0_30px_rgba(52,211,153,0.5)]') : 'text-white'}`}>
              {formatTime(elapsedMs)}
            </div>

            {/* Ghost Timer / Stats */}
            <div className="flex justify-center gap-16 mb-12 text-lg text-slate-400">
              {targetMs && (
                <div className="flex flex-col items-center gap-3">
                  <span className="flex items-center gap-2 uppercase tracking-widest text-xs font-bold"><Trophy size={16} className="text-yellow-500" /> Personal Best</span>
                  <span className="font-mono text-2xl font-bold text-white bg-slate-800/50 px-4 py-1 rounded border border-white/10">{formatTime(targetMs)}</span>
                </div>
              )}
              <div className="flex flex-col items-center gap-3">
                <span className="flex items-center gap-2 uppercase tracking-widest text-xs font-bold"><Target size={16} className="text-blue-400" /> Current Pace</span>
                <span className={`font-mono text-2xl font-bold px-4 py-1 rounded border border-white/10 ${isBehindGhost ? 'text-red-400 bg-red-900/20' : 'text-emerald-400 bg-emerald-900/20'}`}>
                  {targetMs ? (isBehindGhost ? '+' + formatTime(elapsedMs - targetMs) : '-' + formatTime(targetMs - elapsedMs)) : 'N/A'}
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-6">
              {!isReady && elapsedMs === 0 ? (
                <button className="btn-primary py-5 px-12 text-2xl flex items-center gap-4 w-full justify-center max-w-md shadow-[0_10px_30px_rgba(16,185,129,0.3)] hover:-translate-y-1 transition-transform" onClick={handlePrepare}>
                  <Play size={28} fill="currentColor" /> Prepare Session
                </button>
              ) : isReady && elapsedMs === 0 && !isRunning ? (
                <button className="btn-primary py-5 px-12 text-2xl flex items-center gap-4 w-full justify-center max-w-md shadow-[0_10px_30px_rgba(16,185,129,0.3)] hover:-translate-y-1 transition-transform" onClick={handleSolveNow}>
                  <Play size={28} fill="currentColor" /> Solve on LeetCode
                </button>
              ) : isRunning ? (
                <>
                  <button className="btn-secondary py-5 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors hover:bg-white/10 border-white/10" onClick={handlePause}>
                    <Pause size={24} fill="currentColor" /> Pause Timer
                  </button>
                  <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-xl py-5 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors shadow-[0_0_20px_rgba(16,185,129,0.4)]" onClick={handleStop}>
                    <Target size={24} fill="currentColor" /> Complete Run
                  </button>
                </>
              ) : !isRunning && elapsedMs > 0 ? (
                <>
                  <button className="btn-primary py-5 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors" onClick={handleResume}>
                    <Play size={24} fill="currentColor" /> Resume Timer
                  </button>
                  <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-xl py-5 px-8 text-xl flex items-center gap-3 w-full justify-center max-w-xs transition-colors shadow-[0_0_20px_rgba(16,185,129,0.4)]" onClick={handleStop}>
                    <Target size={24} fill="currentColor" /> Complete Run
                  </button>
                </>
              ) : null}
            </div>
          </div>
          
          {!isRunning && elapsedMs > 0 && (
             <button className="mt-8 text-red-400/70 hover:text-red-400 font-semibold transition-colors uppercase tracking-widest text-sm" onClick={handleDiscard}>
               Discard Run & Try Again
             </button>
          )}
        </div>
      </div>
    </div>
  );
};
