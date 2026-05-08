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
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="text-accent" />
            <span className="text-xl font-bold">Kata Machine</span>
          </div>
          <div className="flex items-center gap-6">
            <NavLink 
              to="/" 
              className={({ isActive }) => `flex items-center gap-2 font-semibold pb-1 border-b-2 transition-colors ${isActive ? 'text-accent border-accent' : 'text-secondary border-transparent hover:text-primary'}`}
              end
            >
              <Calendar size={18} /> Today's Session
            </NavLink>
            <NavLink 
              to="/library" 
              className={({ isActive }) => `flex items-center gap-2 font-semibold pb-1 border-b-2 transition-colors ${isActive ? 'text-accent border-accent' : 'text-secondary border-transparent hover:text-primary'}`}
            >
              <BookOpen size={18} /> Problem Library
            </NavLink>

            {user && (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-slate-700">
                <span className="text-sm text-slate-400 truncate max-w-[150px]">
                  {user.email}
                </span>
                <button 
                  onClick={signOut}
                  className="text-secondary hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};
