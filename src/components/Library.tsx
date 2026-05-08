import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore, useActiveProblems } from '../store/useProgressStore';
import { neetcode150 } from '../data/neetcode150';
import { Play, CheckCircle } from 'lucide-react';

export const Library: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgressStore();
  const activeProblems = useActiveProblems();

  const handleStartSession = (problemId: string) => {
    navigate(`/session/${problemId}`);
  };

  const activeCount = activeProblems.length;
  const totalCount = neetcode150.length;

  return (
    <div className="container py-12">
      <header className="mb-12 flex justify-between items-end border-b border-slate-700 pb-8">
        <div>
          <h1 className="text-4xl font-bold mb-3">Problem Library</h1>
          <p className="text-lg text-secondary">Browse all 150 patterns and start tracking new ones.</p>
        </div>
        <div className="card text-center min-w-[200px]">
          <div className="text-4xl font-bold mb-2">{activeCount} / {totalCount}</div>
          <div className="text-sm text-secondary uppercase tracking-wider font-semibold">Active Patterns</div>
        </div>
      </header>

      <section>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
                <th className="py-5 px-6 font-semibold text-secondary text-sm uppercase tracking-wider">Status</th>
                <th className="py-5 px-6 font-semibold text-secondary text-sm uppercase tracking-wider">Problem</th>
                <th className="py-5 px-6 font-semibold text-secondary text-sm uppercase tracking-wider">Category</th>
                <th className="py-5 px-6 font-semibold text-secondary text-sm uppercase tracking-wider">Stats</th>
                <th className="py-5 px-6 font-semibold text-secondary text-sm uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {neetcode150.map((problem) => {
                const pStatus = progress[problem.id];
                const isActive = pStatus?.isActive;

                return (
                  <tr key={problem.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} className="hover:bg-slate-800/50">
                    <td className="py-4 px-6">
                      {isActive ? (
                        <span className="badge active flex items-center gap-1 w-fit">
                          <CheckCircle size={14} /> Active
                        </span>
                      ) : (
                        <span className="badge">Inactive</span>
                      )}
                    </td>
                    <td className="py-4 px-6 font-semibold text-lg">
                      <a href={problem.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)' }} className="hover:text-accent">
                        {problem.name}
                      </a>
                    </td>
                    <td className="py-4 px-6 text-secondary">{problem.category}</td>
                    <td className="py-4 px-6 text-secondary">
                      {isActive && pStatus.baselineTimeMs ? (
                         <span className="font-mono text-sm">Rep: {pStatus.repetitionCount} | EF: {pStatus.easinessFactor.toFixed(2)}</span>
                      ) : (
                         <span className="text-slate-600">-</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right flex justify-end gap-3">
                      <button 
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => handleStartSession(problem.id)}
                      >
                        <Play size={16} />
                        {isActive ? 'Practice' : 'Start Tracking'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
