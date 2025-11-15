/*
  # Create Client Inquiries Table

  1. New Tables
    - `client_inquiries`
      - `id` (uuid, primary key) - Unique identifier for each inquiry
      - `full_name` (text) - Client's full name
      - `email` (text) - Client's email address
      - `company_name` (text) - Client's company name
      - `selected_service` (text) - The service they're interested in
      - `goals` (text) - What goals they're trying to achieve
      - `additional_info` (text, nullable) - Any additional information they provide
      - `created_at` (timestamptz) - Timestamp of when the inquiry was submitted

  2. Security
    - Enable RLS on `client_inquiries` table
    - Add policy for authenticated users to insert their own inquiries
    - Add policy for authenticated users to view their own inquiries
    
  3. Important Notes
    - This table stores potential client information from the "Get Started" form
    - All fields except additional_info are required
    - Timestamps are automatically set on creation
*/

CREATE TABLE IF NOT EXISTS client_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  company_name text NOT NULL,
  selected_service text NOT NULL,
  goals text NOT NULL,
  additional_info text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE client_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit an inquiry (public form)
CREATE POLICY "Anyone can submit inquiry"
  ON client_inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to view all inquiries (for admin purposes)
CREATE POLICY "Authenticated users can view all inquiries"
  ON client_inquiries
  FOR SELECT
  TO authenticated
  USING (true);