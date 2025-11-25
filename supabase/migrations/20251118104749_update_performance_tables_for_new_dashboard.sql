/*
  # Update Performance Dashboard Tables
  
  1. Changes to existing tables
    - Add month column to workshops table for monthly tracking
  
  2. New Tables
    - `promotion_nominations`
      - `id` (uuid, primary key)
      - `category` (text) - "Nominated" or "Not Nominated"
      - `count` (integer) - Number of employees
      - `created_at` (timestamptz)
  
  3. Security
    - Enable RLS on new tables
    - Add policies for authenticated and anonymous users
  
  4. Sample Data
    - Add month data to existing workshops
    - Insert promotion nomination data (70% nominated, 30% not nominated from excellent evaluations)
*/

-- Add month column to workshops table if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'workshops' AND column_name = 'month'
  ) THEN
    ALTER TABLE workshops ADD COLUMN month text;
  END IF;
END $$;

-- Update existing workshops with month data
UPDATE workshops SET month = 'Jan' WHERE workshop_name = 'Leadership Excellence';
UPDATE workshops SET month = 'Feb' WHERE workshop_name = 'Communication Skills';
UPDATE workshops SET month = 'Mar' WHERE workshop_name = 'Time Management';
UPDATE workshops SET month = 'Apr' WHERE workshop_name = 'Conflict Resolution';
UPDATE workshops SET month = 'May' WHERE workshop_name = 'Project Management';

-- Create promotion nominations table
CREATE TABLE IF NOT EXISTS promotion_nominations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE promotion_nominations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to read promotion nominations"
  ON promotion_nominations
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow anonymous users to read promotion nominations"
  ON promotion_nominations
  FOR SELECT
  TO anon
  USING (true);

-- Insert promotion nomination data (assuming 200 excellent evaluations total)
INSERT INTO promotion_nominations (category, count) VALUES
  ('Nominated', 140),
  ('Not Nominated', 60)
ON CONFLICT DO NOTHING;