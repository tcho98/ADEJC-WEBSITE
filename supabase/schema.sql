-- À exécuter une fois dans l'éditeur SQL de ton projet Supabase
-- (Supabase → SQL Editor → New query → coller → Run)

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  location text not null default '',
  event_date timestamptz not null,
  image_url text,
  created_at timestamptz not null default now()
);

-- Active la sécurité au niveau des lignes
alter table events enable row level security;

-- Tout le monde peut LIRE les événements (site public)
create policy "Public can read events"
  on events for select
  using (true);

-- Seule la clé "service role" (utilisée uniquement côté serveur, dans les
-- routes /api protégées par mot de passe) peut créer/modifier/supprimer.
-- Aucune policy INSERT/UPDATE/DELETE n'est ajoutée pour le rôle public :
-- ces opérations passent exclusivement par getSupabaseAdmin() côté serveur.

-- Bucket de stockage pour les images d'événements
insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

create policy "Public can view event images"
  on storage.objects for select
  using (bucket_id = 'event-images');

  
-- ============ MEMBRES ============
-- Contrairement aux autres tables, celle-ci n'a AUCUNE policy publique :
-- ni lecture, ni écriture directe. Tout passe par les routes /api/members
-- côté serveur — l'inscription (POST) est ouverte à tous dans le code de
-- la route elle-même, la liste (GET) exige la session admin. Ça protège
-- les emails/téléphones des membres de toute lecture publique directe.

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null default '',
  message text not null default '',
  created_at timestamptz not null default now()
);

alter table members enable row level security;