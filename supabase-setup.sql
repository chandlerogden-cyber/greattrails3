-- ============================================================
-- Great Trail Golf Club — Supabase Database Setup
-- Run this in Supabase Dashboard > SQL Editor
-- ============================================================

-- ── Profiles (extends auth.users) ───────────────────────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  full_name    text,
  phone        text,
  handicap     numeric(4,1),
  avatar_url   text,
  created_at   timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Tee Times ───────────────────────────────────────────────
create table if not exists public.tee_times (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references public.profiles(id) on delete cascade not null,
  tee_date   date not null,
  tee_time   time not null,
  players    int not null default 1 check (players between 1 and 4),
  holes      int not null default 18 check (holes in (9, 18)),
  notes      text,
  created_at timestamptz default now()
);

-- ── Rounds ──────────────────────────────────────────────────
create table if not exists public.rounds (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.profiles(id) on delete cascade not null,
  played_at   date not null,
  holes       int not null default 18 check (holes in (9, 18)),
  total_score int not null,
  total_putts int,
  notes       text,
  created_at  timestamptz default now()
);

-- ── Hole Scores ─────────────────────────────────────────────
create table if not exists public.hole_scores (
  id          uuid primary key default gen_random_uuid(),
  round_id    uuid references public.rounds(id) on delete cascade not null,
  hole_number int not null check (hole_number between 1 and 18),
  par         int not null check (par between 3 and 5),
  strokes     int not null check (strokes >= 1),
  putts       int check (putts >= 0),
  fairway_hit boolean
);

-- ── Deals / Specials ────────────────────────────────────────
create table if not exists public.deals (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null,
  image_url   text,
  expires_at  date,
  is_active   boolean default true,
  created_at  timestamptz default now()
);

-- ── Row Level Security ──────────────────────────────────────

alter table public.profiles   enable row level security;
alter table public.tee_times  enable row level security;
alter table public.rounds     enable row level security;
alter table public.hole_scores enable row level security;
alter table public.deals      enable row level security;

-- Profiles: own row only
create policy "profiles: own row" on public.profiles
  for all using (auth.uid() = id);

-- Tee times: own rows only
create policy "tee_times: own rows" on public.tee_times
  for all using (auth.uid() = user_id);

-- Rounds: own rows only
create policy "rounds: own rows" on public.rounds
  for all using (auth.uid() = user_id);

-- Hole scores: via round ownership
create policy "hole_scores: own rounds" on public.hole_scores
  for all using (
    exists (
      select 1 from public.rounds r
      where r.id = hole_scores.round_id and r.user_id = auth.uid()
    )
  );

-- Deals: public read, no public write (use service role for admin)
create policy "deals: public read" on public.deals
  for select using (is_active = true);

-- ── Sample deal (remove in production) ─────────────────────
insert into public.deals (title, description, expires_at)
values (
  'Summer Twilight Special',
  'Play 18 holes after 4 PM for a discounted twilight rate. Cart included. Call to book.',
  (current_date + interval '30 days')::date
);
