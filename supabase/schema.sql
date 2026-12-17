-- ============================================================
-- LUBUM NOËL — Schéma Supabase (PostgreSQL)
-- À exécuter dans Supabase > SQL Editor (une seule fois).
-- ============================================================

create table if not exists public.cards (
  id          varchar(12) primary key,
  category    varchar(20)  not null,
  from_name   varchar(60)  not null,
  to_name     varchar(60)  not null,
  message     text         not null check (char_length(message) <= 600),
  created_at  timestamptz  not null default now()
);

alter table public.cards enable row level security;

-- Les clients anonymes ne peuvent QUE créer et lire une carte précise.
-- Aucune permission de modification ou de suppression n'est accordée.
revoke all on public.cards from anon, authenticated;
grant insert, select on public.cards to anon;

-- 1) Création libre (aucune inscription nécessaire)
drop policy if exists "creation de carte" on public.cards;
create policy "creation de carte"
  on public.cards for insert
  to anon
  with check (true);

-- 2) Lecture possible uniquement de la carte demandée :
--    le client doit passer l'identifiant de la carte dans l'en-tête
--    HTTP "x-card-id" (l'application le fait automatiquement).
--    Il est donc IMPOSSIBLE de lister les cartes des autres.
drop policy if exists "lecture par carte" on public.cards;
create policy "lecture par carte"
  on public.cards for select
  to anon
  using (id = current_setting('request.header.x-card-id', true));
