-- ============================================================
-- SCHEMA — Portfolio (PostgreSQL local)
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ─── Projects table ──────────────────────────────────────────
create table if not exists projects (
  id            uuid primary key default uuid_generate_v4(),
  slug          text unique not null,
  title         text not null,
  category      text not null check (category in ('identite','web','edition','affiche','logo')),
  client        text not null default '',
  year          text not null default '',
  tools         text not null default '',
  description   text not null default '',
  context       text,
  images        text[] not null default '{}',
  cover_image   text not null default '',
  published     boolean not null default false,
  "order"       integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ─── Focus projects ──────────────────────────────────────────
create table if not exists focus_projects (
  id       uuid primary key default uuid_generate_v4(),
  title    text not null,
  category text not null check (category in ('identite','web','edition','affiche','logo')),
  bio      text not null default '',
  image    text not null default '',
  "order"  integer not null default 0
);

-- ─── About content (single row) ──────────────────────────────
create table if not exists about (
  id                  uuid primary key default uuid_generate_v4(),
  bio                 text not null default '',
  years_experience    integer not null default 0,
  projects_count      integer not null default 0,
  elearning_count     integer not null default 0,
  skills              text[] not null default '{}',
  tools               text[] not null default '{}',
  experiences         jsonb not null default '[]',
  formations          jsonb not null default '[]',
  updated_at          timestamptz not null default now()
);

-- ─── Auto-update updated_at ──────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger projects_updated_at
  before update on projects
  for each row execute function update_updated_at();

create trigger about_updated_at
  before update on about
  for each row execute function update_updated_at();

-- ─── Seed data ───────────────────────────────────────────────
insert into about (bio, years_experience, projects_count, elearning_count, skills, tools, experiences, formations)
values (
  'Je suis Emma Ely, designer graphique et directrice artistique basée à Laval. Mon travail oscille entre identité visuelle, conception éditoriale et design numérique — toujours avec une attention portée à la typographie, à l''espace et au sens.',
  4, 62, 48,
  ARRAY['Direction artistique','Identité visuelle','Typographie','Mise en page','Édition print','Design UI','Illustration','Motion design','E-learning','Sérigraphie'],
  ARRAY['Figma','Adobe Illustrator','InDesign','Photoshop','After Effects','Articulate Storyline','Procreate'],
  '[
    {"id":"1","role":"Designer graphique indépendante","company":"Paris, France","start":"2024","end":null},
    {"id":"2","role":"Designer graphique & conceptrice e-learning","company":"Orizon Formation","start":"2021","end":"2024"},
    {"id":"3","role":"DNA Design graphique & numérique","company":"ESAG Penninghen, Paris","start":"2019","end":"2024"}
  ]'::jsonb,
  '[
    {"id":"1","degree":"DNA Design graphique & numérique","school":"ESAG Penninghen, Paris","year":"2024"},
    {"id":"2","degree":"MANAA — Mise à niveau arts appliqués","school":"Lycée Paul Poiret, Paris","year":"2019"}
  ]'::jsonb
);

-- ─── Projet de démonstration ─────────────────────────────────
insert into projects (slug, title, category, client, year, tools, description, images, cover_image, published, "order")
values (
  'manifeste-studio',
  'Manifeste Studio',
  'identite',
  'Manifeste Studio',
  '2024',
  'Figma, Illustrator',
  'Direction artistique complète pour Manifeste Studio, agence de communication parisienne. La mission : créer une identité qui incarne leur positionnement — entre artisanat visuel et modernité assumée.',
  ARRAY[]::text[],
  '',
  true,
  1
);