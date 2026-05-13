import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useProgressStore } from '../store/useProgressStore';
import { useAuthStore } from '../store/useAuthStore';
import { Onboarding } from './Onboarding';

export const ProtectedRoute: React.FC = () => {
  const { session, isInitialized } = useAuthStore();
  const { hasCompletedOnboarding } = useProgressStore();

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-400">
        Loading...
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/auth" replace />;
  }

  if (!hasCompletedOnboarding) {
    return <Onboarding />;
  }

  return <Outlet />;
};
