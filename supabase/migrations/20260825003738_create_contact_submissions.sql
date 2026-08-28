/*
# Create contact_submissions table (single-tenant, no auth)

1. New Tables
- `contact_submissions`
  - `id` (uuid, primary key)
  - `name` (text, not null) — person contacting QbiLabs
  - `email` (text, not null) — contact email
  - `company` (text, optional) — company/organization name
  - `service` (text, optional) — which service they're interested in
  - `budget` (text, optional) — estimated budget range
  - `message` (text, not null) — the project description / inquiry
  - `status` (text, default 'new') — internal tracking: new, reviewed, responded, archived
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_submissions`.
- INSERT: allow anon + authenticated (public contact form, no sign-in).
- SELECT/UPDATE/DELETE: no public access — only service role can read/manage submissions.
  This protects submitted inquiries from being read by anonymous visitors.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  service text,
  budget text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions"
ON contact_submissions FOR INSERT
TO anon, authenticated WITH CHECK (true);
