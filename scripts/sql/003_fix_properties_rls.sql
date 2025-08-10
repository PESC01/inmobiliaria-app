-- Asegura RLS correcta para tabla properties
-- Ejecuta después de 001 y 002

-- Habilita RLS por si algo la desactivó
alter table if exists public.properties enable row level security;

-- Re-crea políticas de forma idempotente

-- 1) Público: solo puede ver propiedades publicadas
drop policy if exists properties_select_public on public.properties;
create policy properties_select_public
on public.properties
for select
using (published is true);

-- 2) Autenticados: acceso completo
-- SELECT: ver todas (publicadas y no publicadas)
drop policy if exists properties_select_auth on public.properties;
create policy properties_select_auth
on public.properties
for select
to authenticated
using (true);

-- INSERT
drop policy if exists properties_insert_auth on public.properties;
create policy properties_insert_auth
on public.properties
for insert
to authenticated
with check (true);

-- UPDATE
drop policy if exists properties_update_auth on public.properties;
create policy properties_update_auth
on public.properties
for update
to authenticated
using (true)
with check (true);

-- DELETE
drop policy if exists properties_delete_auth on public.properties;
create policy properties_delete_auth
on public.properties
for delete
to authenticated
using (true);
