/*
  # Update Leadership Plans to Department-Based Structure
  
  1. Changes
    - Drop existing leadership_plans table
    - Create new leadership_plans table with department-based structure
    - `id` (uuid, primary key)
    - `department` (text) - Department name
    - `employee_count` (integer) - Number of employees in leadership plans
    - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on new table
    - Add policies for authenticated and anonymous users
  
  3. Sample Data
    - Insert leadership plan data for 8 departments
*/

-- Drop the old table
DROP TABLE IF EXISTS leadership_plans CASCADE;

-- Create new leadership_plans table with department structure
CREATE TABLE IF NOT EXISTS leadership_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department text NOT NULL,
  employee_count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leadership_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to read leadership plans"
  ON leadership_plans
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow anonymous users to read leadership plans"
  ON leadership_plans
  FOR SELECT
  TO anon
  USING (true);

-- Insert leadership plan data by department
INSERT INTO leadership_plans (department, employee_count) VALUES
  ('Operations', 25),
  ('IT & Digital', 20),
  ('Sales & Marketing', 18),
  ('Finance & Accounts', 15),
  ('Customer Service', 14),
  ('Human Resources', 12),
  ('Procurement', 8),
  ('Legal & Compliance', 7);