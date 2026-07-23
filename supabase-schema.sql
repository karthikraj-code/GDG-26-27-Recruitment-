-- GDG Core Recruitment Registration Table
-- Run this SQL in your Supabase SQL Editor to create the table

CREATE TABLE IF NOT EXISTS registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  register_number TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  department TEXT NOT NULL,
  section TEXT,
  year TEXT NOT NULL DEFAULT 'Second Year',
  year_of_study TEXT,
  domains TEXT[] NOT NULL, -- Array of selected domains
  skills TEXT NOT NULL,
  why_join TEXT NOT NULL,
  portfolio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Optional: add a column to an existing table if you already created it before
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS year_of_study TEXT;

-- Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_registrations_email ON registrations(email);

-- Enforce one application per email address
CREATE UNIQUE INDEX IF NOT EXISTS idx_registrations_email_unique ON registrations(email);

-- Create an index on register_number for faster lookups
CREATE INDEX IF NOT EXISTS idx_registrations_register_number ON registrations(register_number);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON registrations(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow anyone to insert (for registration)
CREATE POLICY "Allow public insert" ON registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow the public anon key to read rows for duplicate checks and basic access
CREATE POLICY "Allow public read" ON registrations
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create a function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to automatically update updated_at
CREATE TRIGGER update_registrations_updated_at
  BEFORE UPDATE ON registrations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

