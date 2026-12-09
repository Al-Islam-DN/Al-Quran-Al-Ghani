-- Al-Quran Al Ghani — bookmarks sync table.
--
-- Run this once in the Supabase dashboard (SQL Editor) for the
-- al-quran-al-ghani project. Until it has been run, the website keeps
-- working with on-device bookmarks only: the app's sync calls fail
-- quietly and nothing is lost.
--
-- One row per (user, surah, ayah). Row Level Security restricts every
-- operation to the signed-in user's own rows.

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  surah int not null,
  ayah int not null,
  note text,
  created_at timestamptz not null default now(),
  unique (user_id, surah, ayah)
);

alter table public.bookmarks enable row level security;

drop policy if exists "Bookmarks are viewable by their owner" on public.bookmarks;
create policy "Bookmarks are viewable by their owner"
  on public.bookmarks
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own bookmarks" on public.bookmarks;
create policy "Users can insert their own bookmarks"
  on public.bookmarks
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own bookmarks" on public.bookmarks;
create policy "Users can update their own bookmarks"
  on public.bookmarks
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own bookmarks" on public.bookmarks;
create policy "Users can delete their own bookmarks"
  on public.bookmarks
  for delete
  using (auth.uid() = user_id);
