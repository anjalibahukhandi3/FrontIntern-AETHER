-- Supabase Schema for Student Dashboard Prototype

-- Create courses table
create table if not exists courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table courses enable row level security;

-- Create policy to allow read access to anyone (anonymous / authenticated)
create policy "Allow public read access to courses"
  on courses for select
  using (true);

-- Insert seed data (3-4 mock courses)
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 78, 'Atom'),
  ('Next.js Server Actions', 42, 'Zap'),
  ('Motion Design & Physics', 95, 'Activity'),
  ('PostgreSQL & Supabase Core', 15, 'Database')
on conflict do nothing;
