-- 001_initial_schema.sql

create extension if not exists "uuid-ossp";

create table user_goals (
  user_id uuid primary key references auth.users(id) on delete cascade,
  updated_at timestamptz default now(),
  goal_type text default 'custom' check (goal_type in ('cut', 'bulk', 'maintain', 'custom')),
  daily_calories integer not null default 2000,
  daily_protein_g integer not null default 150,
  daily_carbs_g integer not null default 200,
  daily_fat_g integer not null default 65
);

create table scans (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scanned_at timestamptz default now(),
  -- We do NOT store the raw image. Only store the analysis result.
  -- This keeps costs and privacy concerns low.
  analysis_result jsonb not null,
  cuisine_context text,
  dish_count integer,
  -- Location context (optional, helps build hawker-specific context over time)
  location_label text -- e.g. "Maxwell Food Centre" — user-entered, not GPS
);

create table meal_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  logged_at timestamptz default now(),
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')),

  -- Dish info (from scan result or manual entry)
  dish_name text not null,
  local_name text, -- e.g. "白鸡饭"
  scan_id uuid references scans(id) on delete set null,

  -- Nutrition (stored as entered, not recomputed)
  calories integer,
  protein_g numeric,
  carbs_g numeric,
  fat_g numeric,

  -- Metadata
  is_estimated boolean default true,
  confidence text check (confidence in ('high', 'medium', 'low')),
  notes text
);

-- Daily summary view (used by the log page for fast queries)
create view daily_nutrition as
select
  user_id,
  date_trunc('day', logged_at at time zone 'Asia/Singapore')::date as log_date,
  sum(calories) as total_calories,
  sum(protein_g) as total_protein_g,
  sum(carbs_g) as total_carbs_g,
  sum(fat_g) as total_fat_g,
  count(*) as meal_count
from meal_logs
group by user_id, date_trunc('day', logged_at at time zone 'Asia/Singapore')::date;

-- Indexes
create index idx_meal_logs_user_date on meal_logs(user_id, logged_at desc);
create index idx_scans_user on scans(user_id, scanned_at desc);

-- RLS
alter table user_goals enable row level security;
alter table scans enable row level security;
alter table meal_logs enable row level security;

create policy "user_goals_own" on user_goals for all using (auth.uid() = user_id);
create policy "scans_own" on scans for all using (auth.uid() = user_id);
create policy "meal_logs_own" on meal_logs for all using (auth.uid() = user_id);
