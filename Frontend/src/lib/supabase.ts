import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Simulation {
  id?: string;
  user_id: string;
  duration_hours: number;
  avg_renewable_percent: number;
  total_fossil_used: number;
  co2_emissions: number;
  co2_saved: number;
  efficiency_score: string;
  efficiency_points: number;
  avg_solar: number;
  avg_wind: number;
  avg_hydro: number;
  hours_fully_green: number;
  weather_condition: string;
  created_at?: string;
}

export interface LeaderboardEntry {
  id?: string;
  user_id: string;
  username: string;
  best_efficiency_score: number;
  best_renewable_percent: number;
  total_simulations: number;
  achievements: string[];
  created_at?: string;
  updated_at?: string;
}
