CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  access TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO users (name, email, role, access) VALUES 
  ('Ahmed Farag', 'ahmed.farag@tabby.ai', 'wfm', 'super_admin'),
  ('Ahmed Farag', 'ahmed.farag@tabby.sa', 'wfm', "super_admin")
ON CONFLICT (email) DO NOTHING;