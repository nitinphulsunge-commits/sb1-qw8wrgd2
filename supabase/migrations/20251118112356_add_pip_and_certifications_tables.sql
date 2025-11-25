/*
  # Add Performance Improvement Plans and Certifications Tables

  1. New Tables
    - `performance_improvement_plans`
      - `id` (uuid, primary key)
      - `month` (text) - Month label (e.g., 'Jan', 'Feb')
      - `count` (integer) - Number of PIPs that month
      - `created_at` (timestamp)
    
    - `certifications_awarded`
      - `id` (uuid, primary key)
      - `month` (text) - Month label (e.g., 'Jan', 'Feb')
      - `count` (integer) - Number of certifications awarded
      - `created_at` (timestamp)
  
  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to read data
  
  3. Sample Data
    - Insert 12 months of sample data for both tables
*/

CREATE TABLE IF NOT EXISTS performance_improvement_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS certifications_awarded (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE performance_improvement_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications_awarded ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view PIPs"
  ON performance_improvement_plans
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can view certifications"
  ON certifications_awarded
  FOR SELECT
  TO authenticated
  USING (true);

-- Insert sample data for PIPs
INSERT INTO performance_improvement_plans (month, count) VALUES
  ('Jan', 8),
  ('Feb', 12),
  ('Mar', 10),
  ('Apr', 15),
  ('May', 9),
  ('Jun', 11),
  ('Jul', 7),
  ('Aug', 14),
  ('Sep', 13),
  ('Oct', 10),
  ('Nov', 8),
  ('Dec', 6);

-- Insert sample data for certifications
INSERT INTO certifications_awarded (month, count) VALUES
  ('Jan', 45),
  ('Feb', 52),
  ('Mar', 48),
  ('Apr', 60),
  ('May', 55),
  ('Jun', 68),
  ('Jul', 50),
  ('Aug', 72),
  ('Sep', 65),
  ('Oct', 70),
  ('Nov', 58),
  ('Dec', 62);