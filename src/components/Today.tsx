import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDueProblems } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import { Play, CheckCircle, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const Today: React.FC = () => {
  const navigate = useNavigate();
  const dueProblems = useDueProblems();
  
  const [completedToday] = useState<string[]>([]); // We can keep track via store in real app, but this mock works for now if session removes them from due

  const handleStartSession = (problemId: string) => {
    navigate(`/session/${problemId}`);
  };

  const dueCount = dueProblems.length;
  const isAllDone = dueCount === 0 && completedToday.length > 0;

  return (
    <div className="container py-12 max-w-4xl">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Today's Session</h1>
        <p className="text-xl text-secondary">
          {dueCount > 0 ? `You have ${dueCount} pattern${dueCount > 1 ? 's' : ''} to review today.` : 'You are all caught up for today!'}
        </p>
      </header>

      {isAllDone && (
        <div className="card text-center py-12 border-accent-primary bg-accent-bg mb-8">
          <CheckCircle className="text-accent mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold mb-2">Session Complete!</h2>
          <p className="text-secondary">Great job staying consistent. See you tomorrow.</p>
        </div>
      )}

      {dueCount > 0 && (
        <div className="grid grid-cols-1 gap-6">
          {dueProblems.map((p) => {
            const problem = neetcode150.find(n => n.id === p.problemId);
            if (!problem) return null;
            
            return (
              <div key={p.problemId} className="card flex flex-col md:flex-row md:items-center justify-between gap-6" style={{ borderColor: 'var(--accent-primary)', borderWidth: '2px' }}>
                <div>
                  <div className="text-sm text-secondary mb-2 font-semibold tracking-wider uppercase">{problem.category}</div>
                  <h3 className="text-2xl font-bold mb-3">{problem.name}</h3>
                  <div className="text-secondary flex items-center gap-2">
                    <Clock size={16} />
                    <span>Next Review: {formatDistanceToNow(new Date(p.nextReviewDate), { addSuffix: true })}</span>
                    <span className="mx-2">•</span>
                    <span>Rep: {p.repetitionCount}</span>
                  </div>
                </div>
                <button 
                  className="btn-primary py-3 px-6 text-lg flex items-center justify-center gap-3 whitespace-nowrap"
                  onClick={() => handleStartSession(problem.id)}
                >
                  <Play size={20} /> Start Timer
                </button>
              </div>
            );
          })}
        </div>
      )}
      
      {dueCount === 0 && !isAllDone && (
        <div className="text-center text-secondary py-12">
          <p className="text-lg">No active patterns are due for review.</p>
          <p className="mt-2">Head over to the Problem Library to start tracking a new pattern.</p>
        </div>
      )}
    </div>
  );
};
