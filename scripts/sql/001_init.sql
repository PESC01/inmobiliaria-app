-- Esquema inicial para inmobiliaria

-- Extensiones necesarias (si no existen)
create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";

-- Tabla de propiedades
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

-- Tabla de leads (consultas)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete set null,
  name text,
  phone text,
  message text,
  via_whatsapp boolean default true,
  created_at timestamptz default now()
);

-- Habilitar RLS
alter table public.properties enable row level security;
alter table public.leads enable row level security;

-- Políticas de properties
-- Cualquiera puede ver propiedades publicadas
create policy if not exists "properties_select_public"
on public.properties for select
using (published is true);

-- Solo usuarios autenticados pueden insertar/editar/borrar
create policy if not exists "properties_write_auth"
on public.properties for all
to authenticated
using (true)
with check (true);

-- Políticas de leads
-- Insertar leads: cualquiera (permite captar consultas anónimas)
create policy if not exists "leads_insert_everyone"
on public.leads for insert
with check (true);

-- Ver leads: solo usuarios autenticados (admin app controla quién es admin)
create policy if not exists "leads_select_auth"
on public.leads for select
to authenticated
using (true);

-- Opcional: evitar updates/deletes de leads por público
create policy if not exists "leads_update_delete_auth"
on public.leads for update
to authenticated
using (true)
with check (true);

create policy if not exists "leads_delete_auth"
on public.leads for delete
to authenticated
using (true);
