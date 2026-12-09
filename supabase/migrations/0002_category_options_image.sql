-- Imagen con todas las opciones de cada categoría (se muestra al entrar en la categoría).
alter table public.categories add column if not exists options_image text;
