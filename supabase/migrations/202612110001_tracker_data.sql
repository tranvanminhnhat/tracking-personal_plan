create table if not exists public.tracker_data (
 user_id uuid primary key references auth.users(id) on delete cascade,
 daily_entries jsonb not null default '{}'::jsonb,
 weekly_reviews jsonb not null default '{}'::jsonb,
 monthly_records jsonb not null default '{}'::jsonb,
 roadmap_progress jsonb not null default '{}'::jsonb,
 settings jsonb not null default '{"currency":"VND","timezone":"Asia/Saigon"}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.tracker_data enable row level security;
create policy "Users can read their tracker data" on public.tracker_data for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their tracker data" on public.tracker_data for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their tracker data" on public.tracker_data for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
