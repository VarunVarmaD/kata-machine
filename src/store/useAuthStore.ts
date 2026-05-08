import { create } from 'zustand';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { useProgressStore } from './useProgressStore';

type AuthState = {
  session: Session | null;
  user: User | null;
  isInitialized: boolean;
  initialize: () => void;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isInitialized: false,

  initialize: () => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      set({ session, user: session?.user ?? null, isInitialized: true });
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, user: session?.user ?? null });
      if (!session) {
        useProgressStore.getState().clearProgress();
      } else if (!useProgressStore.getState().isInitialized) {
        useProgressStore.getState().fetchProgress();
      }
    });
  },

  signOut: async () => {
    await supabase.auth.signOut();
  },
}));
