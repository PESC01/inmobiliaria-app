-- Migración: corrige políticas sin "IF NOT EXISTS"
-- Ejecuta este script después del 001_init.sql para crear/actualizar políticas de forma idempotente.

-- Extensiones (seguras de re-ejecutar)
create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";

-- Tablas (por si 001 no corrió)
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  price numeric,
  address text,
  city text,
  state text,
  type text,
  bedrooms int,
  bathrooms int,
  area int,
  description text,
  features text[],
  images text[],
  published boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete set null,
  name text,
  phone text,
  message text,
  via_whatsapp boolean default true,
  created_at timestamptz default now()
);

-- Asegura RLS
alter table public.properties enable row level security;
alter table public.leads enable row level security;

-- POLÍTICAS: usa DROP ... IF EXISTS + CREATE (en lugar de IF NOT EXISTS)

-- PROPERTIES
drop policy if exists properties_select_public on public.properties;
create policy properties_select_public
on public.properties
for select
using (published is true);

-- Escritura solo autenticados (separadas por operación para claridad)
drop policy if exists properties_insert_auth on public.properties;
create policy properties_insert_auth
on public.properties
for insert
to authenticated
with check (true);

drop policy if exists properties_update_auth on public.properties;
create policy properties_update_auth
on public.properties
for update
to authenticated
using (true)
with check (true);

drop policy if exists properties_delete_auth on public.properties;
create policy properties_delete_auth
on public.properties
for delete
to authenticated
using (true);

-- LEADS
drop policy if exists leads_insert_everyone on public.leads;
create policy leads_insert_everyone
on public.leads
for insert
with check (true);

drop policy if exists leads_select_auth on public.leads;
create policy leads_select_auth
on public.leads
for select
to authenticated
using (true);

drop policy if exists leads_update_auth on public.leads;
create policy leads_update_auth
on public.leads
for update
to authenticated
using (true)
with check (true);

drop policy if exists leads_delete_auth on public.leads;
create policy leads_delete_auth
on public.leads
for delete
to authenticated
using (true);

-- Índices útiles (opcionales)
create index if not exists idx_properties_published_created_at
  on public.properties (published, created_at desc);

create index if not exists idx_properties_city on public.properties (city);
create index if not exists idx_properties_type on public.properties (type);
