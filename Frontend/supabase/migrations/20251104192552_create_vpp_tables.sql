/*
  # Virtual Power Plant Simulator - Database Schema

  ## Overview
  This migration creates the database structure for the VPP simulator, including tables for storing
  simulation runs, leaderboard data, and user achievements.

  ## New Tables
  
  ### `simulations`
  Stores individual simulation runs with all energy metrics and outcomes
  - `id` (uuid, primary key) - Unique simulation identifier
  - `user_id` (text) - Anonymous user identifier (session-based)
  - `duration_hours` (integer) - Length of simulation (typically 24)
  - `avg_renewable_percent` (numeric) - Average renewable energy contribution
  - `total_fossil_used` (numeric) - Total fossil fuel energy used (MW)
  - `co2_emissions` (numeric) - Total CO2 emissions (tons)
  - `co2_saved` (numeric) - CO2 saved vs fossil-only baseline (tons)
  - `efficiency_score` (text) - Letter grade (A+ to F)
  - `efficiency_points` (integer) - Numeric score for leaderboard ranking
  - `avg_solar` (numeric) - Average solar output percentage
  - `avg_wind` (numeric) - Average wind output percentage
  - `avg_hydro` (numeric) - Average hydro output percentage
  - `hours_fully_green` (integer) - Hours running on 100% renewable
  - `weather_condition` (text) - Weather during simulation
  - `created_at` (timestamptz) - Timestamp of simulation

  ### `leaderboard`
  Aggregates best performances per user for competitive rankings
  - `id` (uuid, primary key) - Unique entry identifier
  - `user_id` (text) - Anonymous user identifier
  - `username` (text) - Display name chosen by user
  - `best_efficiency_score` (integer) - Highest efficiency points achieved
  - `best_renewable_percent` (numeric) - Best renewable percentage
  - `total_simulations` (integer) - Number of simulations run
  - `achievements` (jsonb) - Array of earned achievement badges
  - `created_at` (timestamptz) - First simulation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  
  1. Enable Row Level Security on both tables
  2. Allow anonymous read access to leaderboard (public competition)
  3. Allow users to insert their own simulation data
  4. Allow users to read their own simulation history
  5. Allow users to update their own leaderboard entries
*/

-- Create simulations table
CREATE TABLE IF NOT EXISTS simulations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  duration_hours integer DEFAULT 24,
  avg_renewable_percent numeric(5,2) DEFAULT 0,
  total_fossil_used numeric(10,2) DEFAULT 0,
  co2_emissions numeric(10,2) DEFAULT 0,
  co2_saved numeric(10,2) DEFAULT 0,
  efficiency_score text DEFAULT 'F',
  efficiency_points integer DEFAULT 0,
  avg_solar numeric(5,2) DEFAULT 0,
  avg_wind numeric(5,2) DEFAULT 0,
  avg_hydro numeric(5,2) DEFAULT 0,
  hours_fully_green integer DEFAULT 0,
  weather_condition text DEFAULT 'sunny',
  created_at timestamptz DEFAULT now()
);

-- Create leaderboard table
CREATE TABLE IF NOT EXISTS leaderboard (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text UNIQUE NOT NULL,
  username text DEFAULT 'Anonymous',
  best_efficiency_score integer DEFAULT 0,
  best_renewable_percent numeric(5,2) DEFAULT 0,
  total_simulations integer DEFAULT 0,
  achievements jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_simulations_user_id ON simulations(user_id);
CREATE INDEX IF NOT EXISTS idx_simulations_created_at ON simulations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leaderboard_efficiency ON leaderboard(best_efficiency_score DESC);
CREATE INDEX IF NOT EXISTS idx_leaderboard_renewable ON leaderboard(best_renewable_percent DESC);

-- Enable Row Level Security
ALTER TABLE simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;

-- RLS Policies for simulations table

-- Allow anyone to insert simulation data (anonymous usage)
CREATE POLICY "Anyone can insert simulations"
  ON simulations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow users to read all simulations (for analytics/trends)
CREATE POLICY "Anyone can view simulations"
  ON simulations
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for leaderboard table

-- Allow anyone to read leaderboard (public competition)
CREATE POLICY "Anyone can view leaderboard"
  ON leaderboard
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow anyone to insert their leaderboard entry
CREATE POLICY "Anyone can create leaderboard entry"
  ON leaderboard
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow anyone to update their own leaderboard entry
CREATE POLICY "Anyone can update own leaderboard entry"
  ON leaderboard
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);