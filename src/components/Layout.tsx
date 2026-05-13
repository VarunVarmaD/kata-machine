import React, { useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { BookOpen, Calendar, LayoutDashboard, LogOut } from 'lucide-react';
import { useProgressStore } from '../store/useProgressStore';
import { useAuthStore } from '../store/useAuthStore';

export const Layout: React.FC = () => {
  const fetchProgress = useProgressStore(state => state.fetchProgress);
  const isInitialized = useProgressStore(state => state.isInitialized);
  const { user, signOut } = useAuthStore();

  useEffect(() => {
    if (!isInitialized && user) {
      fetchProgress();
    }
  }, [fetchProgress, isInitialized, user]);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <nav className="sticky top-0 z-10 w-full mb-8 pt-6 pb-2 layout-wrapper">
        <div className="card px-8 py-4 flex flex-col md:flex-row items-center justify-between rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] border-white/5 backdrop-blur-xl bg-slate-900/60 transition-all hover:border-white/10 hover:bg-slate-900/80 gap-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="text-emerald-400" />
            <span className="text-2xl font-bold brand-font tracking-tight text-white">Kata Machine</span>
          </div>
          <div className="flex items-center gap-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => `flex items-center gap-2 font-semibold transition-all hover-lift ${isActive ? 'text-emerald-400 text-shadow-glow' : 'text-slate-400 hover:text-white'}`}
              end
            >
              <Calendar size={18} /> Today
            </NavLink>
            <NavLink 
              to="/library" 
              className={({ isActive }) => `flex items-center gap-2 font-semibold transition-all hover-lift ${isActive ? 'text-emerald-400 text-shadow-glow' : 'text-slate-400 hover:text-white'}`}
            >
              <BookOpen size={18} /> Library
            </NavLink>

            {user && (
              <div className="flex items-center gap-4 ml-2 pl-6 border-l border-white/10">
                <span className="text-sm font-mono text-slate-500 truncate max-w-[150px]">
                  {user.email}
                </span>
                <button 
                  onClick={signOut}
                  className="text-slate-500 hover:text-red-400 transition-colors hover-lift"
                  title="Sign Out"
                >
                  <LogOut size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-1 relative z-10 w-full animate-fade-in layout-wrapper">
        <Outlet />
      </main>
    </div>
  );
};
