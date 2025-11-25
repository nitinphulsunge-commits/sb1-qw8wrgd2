/*
  # Performance and Development Dashboard Schema

  1. New Tables
    - `certifications_trend`
      - `id` (uuid, primary key)
      - `month` (text) - Month label
      - `count` (integer) - Number of certifications
      - `created_at` (timestamptz)
    
    - `leadership_plans`
      - `id` (uuid, primary key)
      - `plan_type` (text) - Type of leadership plan
      - `count` (integer) - Number of employees
      - `created_at` (timestamptz)
    
    - `training_programs`
      - `id` (uuid, primary key)
      - `month` (text) - Month label
      - `technical` (integer) - Technical training count
      - `soft_skills` (integer) - Soft skills training count
      - `compliance` (integer) - Compliance training count
      - `created_at` (timestamptz)
    
    - `evaluation_scores`
      - `id` (uuid, primary key)
      - `department` (text) - Department name
      - `score` (numeric) - Average evaluation score
      - `created_at` (timestamptz)
    
    - `pip_trend`
      - `id` (uuid, primary key)
      - `month` (text) - Month label
      - `count` (integer) - Number of PIPs
      - `created_at` (timestamptz)
    
    - `employee_satisfaction`
      - `id` (uuid, primary key)
      - `category` (text) - Satisfaction category
      - `percentage` (numeric) - Percentage value
      - `created_at` (timestamptz)
    
    - `promotions`
      - `id` (uuid, primary key)
      - `type` (text) - 'job_level' or 'financial'
      - `count` (integer) - Number of promotions
      - `created_at` (timestamptz)
    
    - `award_nominations`
      - `id` (uuid, primary key)
      - `category` (text) - Award category
      - `count` (integer) - Number of nominations
      - `created_at` (timestamptz)
    
    - `workshops`
      - `id` (uuid, primary key)
      - `workshop_name` (text) - Workshop name
      - `participants` (integer) - Number of participants
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read data
*/

-- Certifications Trend
CREATE TABLE IF NOT EXISTS certifications_trend (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month text NOT NULL,
  count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE certifications_trend ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read certifications trend"
  ON certifications_trend FOR SELECT
  TO authenticated
  USING (true);

-- Leadership Plans
CREATE TABLE IF NOT EXISTS leadership_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_type text NOT NULL,
  count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leadership_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read leadership plans"
  ON leadership_plans FOR SELECT
  TO authenticated
  USING (true);

-- Training Programs
CREATE TABLE IF NOT EXISTS training_programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month text NOT NULL,
  technical integer DEFAULT 0,
  soft_skills integer DEFAULT 0,
  compliance integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE training_programs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read training programs"
  ON training_programs FOR SELECT
  TO authenticated
  USING (true);

-- Evaluation Scores
CREATE TABLE IF NOT EXISTS evaluation_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department text NOT NULL,
  score numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE evaluation_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read evaluation scores"
  ON evaluation_scores FOR SELECT
  TO authenticated
  USING (true);

-- PIP Trend
CREATE TABLE IF NOT EXISTS pip_trend (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month text NOT NULL,
  count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pip_trend ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read pip trend"
  ON pip_trend FOR SELECT
  TO authenticated
  USING (true);

-- Employee Satisfaction
CREATE TABLE IF NOT EXISTS employee_satisfaction (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  percentage numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE employee_satisfaction ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read employee satisfaction"
  ON employee_satisfaction FOR SELECT
  TO authenticated
  USING (true);

-- Promotions
CREATE TABLE IF NOT EXISTS promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL,
  count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read promotions"
  ON promotions FOR SELECT
  TO authenticated
  USING (true);

-- Award Nominations
CREATE TABLE IF NOT EXISTS award_nominations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE award_nominations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read award nominations"
  ON award_nominations FOR SELECT
  TO authenticated
  USING (true);

-- Workshops
CREATE TABLE IF NOT EXISTS workshops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_name text NOT NULL,
  participants integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE workshops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read workshops"
  ON workshops FOR SELECT
  TO authenticated
  USING (true);

-- Insert sample data
INSERT INTO certifications_trend (month, count) VALUES
  ('Jan', 12),
  ('Feb', 18),
  ('Mar', 15),
  ('Apr', 22),
  ('May', 28),
  ('Jun', 25);

INSERT INTO leadership_plans (plan_type, count) VALUES
  ('Emerging Leaders', 45),
  ('Mid-Level Managers', 32),
  ('Executive Track', 18),
  ('Team Leads', 56);

INSERT INTO training_programs (month, technical, soft_skills, compliance) VALUES
  ('Jan', 85, 65, 120),
  ('Feb', 92, 78, 115),
  ('Mar', 88, 82, 125),
  ('Apr', 95, 88, 130),
  ('May', 102, 92, 128),
  ('Jun', 98, 95, 135);

INSERT INTO evaluation_scores (department, score) VALUES
  ('Engineering', 4.2),
  ('Sales', 4.5),
  ('Marketing', 4.3),
  ('HR', 4.6),
  ('Finance', 4.1),
  ('Operations', 4.4);

INSERT INTO pip_trend (month, count) VALUES
  ('Jan', 8),
  ('Feb', 6),
  ('Mar', 5),
  ('Apr', 7),
  ('May', 4),
  ('Jun', 3);

INSERT INTO employee_satisfaction (category, percentage) VALUES
  ('Very Satisfied', 42),
  ('Satisfied', 35),
  ('Neutral', 15),
  ('Dissatisfied', 8);

INSERT INTO promotions (type, count) VALUES
  ('job_level', 68),
  ('financial', 45);

INSERT INTO award_nominations (category, count) VALUES
  ('Excellence Award', 28),
  ('Innovation Award', 15),
  ('Team Player', 42),
  ('Leadership Award', 12);

INSERT INTO workshops (workshop_name, participants) VALUES
  ('Communication Skills', 85),
  ('Project Management', 62),
  ('Data Analytics', 48),
  ('Leadership 101', 55),
  ('Conflict Resolution', 38);