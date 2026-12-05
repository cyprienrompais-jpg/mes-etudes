-- Base de données de l'application « Mes Études » (Supabase).
-- À coller une seule fois dans Supabase → SQL Editor → New query → Run.
-- Chaque utilisateur ne peut lire et modifier QUE ses propres lignes (Row Level Security).

-- Progression, révisions, planning, travaux à rendre, liens DS ↔ chapitres, réglages
create table if not exists public.user_data (
  user_id    uuid not null references auth.users (id) on delete cascade,
  kind       text not null,
  key        text not null,
  value      jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, key)
);
alter table public.user_data enable row level security;
drop policy if exists "chacun ses donnees" on public.user_data;
create policy "chacun ses donnees" on public.user_data
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Cours Junia importés (privés : visibles uniquement par leur propriétaire)
create table if not exists public.user_chapters (
  user_id    uuid not null references auth.users (id) on delete cascade,
  id         text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.user_chapters enable row level security;
drop policy if exists "chacun ses cours" on public.user_chapters;
create policy "chacun ses cours" on public.user_chapters
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Signalements d'erreurs (bouton « Signaler une erreur » sur chaque carte)
create table if not exists public.error_reports (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  chapter_id text,
  card       text,
  message    text not null check (char_length(message) <= 2000),
  created_at timestamptz not null default now()
);
alter table public.error_reports enable row level security;
drop policy if exists "ajouter ses signalements" on public.error_reports;
create policy "ajouter ses signalements" on public.error_reports
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "lire ses signalements" on public.error_reports;
create policy "lire ses signalements" on public.error_reports
  for select to authenticated using ((select auth.uid()) = user_id);

-- Accès par l'API pour les utilisateurs connectés (les règles ci-dessus limitent chacun à ses lignes)
grant select, insert, update, delete on public.user_data to authenticated;
grant select, insert, update, delete on public.user_chapters to authenticated;
grant select, insert on public.error_reports to authenticated;
revoke all on public.user_data, public.user_chapters, public.error_reports from anon;
