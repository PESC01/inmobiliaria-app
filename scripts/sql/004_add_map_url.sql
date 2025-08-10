-- Añade el campo de ubicación de Google Maps para cada inmueble
alter table if exists public.properties
  add column if not exists map_url text;

-- Opcional: Si quieres permitir nulos y no romper inserts existentes,
-- no añadas restricciones adicionales.
-- Puedes crear luego una validación con CHECK si lo deseas.
