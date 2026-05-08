import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials are missing. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env.local file.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

export type DatabaseProgress = {
  problem_id: string;
  baseline_time_ms: number | null;
  last_time_ms: number | null;
  easiness_factor: number;
  interval_days: number;
  repetition_count: number;
  next_review_date: string;
  last_quality_score: number | null;
  is_active: boolean;
};
