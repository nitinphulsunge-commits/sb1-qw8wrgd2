/*
  # Add Promotions Data Table
  
  1. New Tables
    - `promotions_data`
      - `id` (uuid, primary key)
      - `department` (text) - Department name
      - `job_promotion` (integer) - Number of job level promotions
      - `financial_promotion` (integer) - Number of financial promotions
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on `promotions_data` table
    - Add policy for authenticated users to read data
  
  3. Sample Data
    - Insert promotion data for 8 departments
*/

CREATE TABLE IF NOT EXISTS promotions_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department text NOT NULL,
  job_promotion integer NOT NULL DEFAULT 0,
  financial_promotion integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE promotions_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to read promotions data"
  ON promotions_data
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow anonymous users to read promotions data"
  ON promotions_data
  FOR SELECT
  TO anon
  USING (true);

INSERT INTO promotions_data (department, job_promotion, financial_promotion) VALUES
  ('Operations', 35, 28),
  ('IT & Digital', 30, 25),
  ('Sales & Marketing', 25, 21),
  ('Finance & Accounts', 20, 16),
  ('Customer Service', 18, 14),
  ('Human Resources', 15, 11),
  ('Procurement', 10, 8),
  ('Legal & Compliance', 8, 7);