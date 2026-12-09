-- ============================================================
-- Don Armando — esquema de base de datos (Supabase / Postgres)
-- Ejecutar en el SQL Editor de Supabase o con `supabase db push`.
-- ============================================================

create extension if not exists pgcrypto;

-- Administradores -------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Categorías ------------------------------------------------------
create table if not exists public.categories (
  id text primary key default gen_random_uuid()::text,
  slug text not null unique,
  name text not null,
  family text not null default 'papeles' check (family in ('regalo','papeles','cartulinas','sobres','etiquetas')),
  number int not null default 0,
  tagline text not null default '',
  description text not null default '',
  image text,
  options_image text,
  art text not null default 'sheet',
  accent text not null default '#642C42',
  position int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Productos -------------------------------------------------------
create table if not exists public.products (
  id text primary key default gen_random_uuid()::text,
  category_id text not null references public.categories (id) on delete restrict,
  name text not null,
  slug text not null unique,
  code text,
  short_description text not null default '',
  description text not null default '',
  highlights jsonb not null default '[]',
  uses jsonb not null default '[]',
  specifications jsonb not null default '[]',
  options jsonb not null default '[]',
  rules jsonb not null default '[]',
  swatch text,
  palette jsonb not null default '[]',
  art text not null default 'sheet',
  image text,
  gallery jsonb not null default '[]',
  tags jsonb not null default '[]',
  group_key text,
  featured boolean not null default false,
  active boolean not null default true,
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products (category_id, position);
create index if not exists products_group_idx on public.products (group_key);

-- Variantes (precio y stock opcionales por combinación) -----------
create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products (id) on delete cascade,
  name text not null default '',
  attributes jsonb not null default '{}',
  price numeric(12,2),          -- null = precio a consultar
  stock int,                    -- null = disponibilidad a confirmar
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists variants_product_idx on public.product_variants (product_id);

-- Consultas y pedidos ---------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'pedido' check (type in ('pedido','mayorista','contacto')),
  customer_name text,
  business_name text,
  location text,
  phone text,
  email text,
  business_type text,
  products jsonb,
  message text,
  notes text,
  status text not null default 'nuevo' check (status in ('nuevo','en_proceso','respondido','cerrado')),
  created_at timestamptz not null default now()
);
create index if not exists inquiries_created_idx on public.inquiries (created_at desc);

-- Configuración del sitio (una sola fila) -------------------------
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id, data) values (1, '{}') on conflict (id) do nothing;

-- updated_at automático
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;

-- admins: cada usuario ve solo su propia fila; nadie la modifica desde el cliente
drop policy if exists "admins self read" on public.admins;
create policy "admins self read" on public.admins for select to authenticated using (user_id = auth.uid());

-- catálogo: lectura pública de lo activo, escritura solo admin
drop policy if exists "categories public read" on public.categories;
create policy "categories public read" on public.categories for select using (active or public.is_admin());
drop policy if exists "categories admin write" on public.categories;
create policy "categories admin write" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "products public read" on public.products;
create policy "products public read" on public.products for select using (active or public.is_admin());
drop policy if exists "products admin write" on public.products;
create policy "products admin write" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "variants public read" on public.product_variants;
create policy "variants public read" on public.product_variants for select using (active or public.is_admin());
drop policy if exists "variants admin write" on public.product_variants;
create policy "variants admin write" on public.product_variants for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- consultas: cualquiera puede crear (formularios / carrito); solo admin lee y gestiona
drop policy if exists "inquiries public insert" on public.inquiries;
create policy "inquiries public insert" on public.inquiries for insert to anon, authenticated
  with check (status = 'nuevo' and notes is null);
drop policy if exists "inquiries admin read" on public.inquiries;
create policy "inquiries admin read" on public.inquiries for select to authenticated using (public.is_admin());
drop policy if exists "inquiries admin update" on public.inquiries;
create policy "inquiries admin update" on public.inquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "inquiries admin delete" on public.inquiries;
create policy "inquiries admin delete" on public.inquiries for delete to authenticated using (public.is_admin());

-- configuración: lectura pública, escritura admin
drop policy if exists "settings public read" on public.site_settings;
create policy "settings public read" on public.site_settings for select using (true);
drop policy if exists "settings admin write" on public.site_settings;
create policy "settings admin write" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- Storage: bucket público para imágenes del catálogo
-- ============================================================
insert into storage.buckets (id, name, public) values ('catalog', 'catalog', true) on conflict (id) do nothing;

drop policy if exists "catalog public read" on storage.objects;
create policy "catalog public read" on storage.objects for select using (bucket_id = 'catalog');
drop policy if exists "catalog admin insert" on storage.objects;
create policy "catalog admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'catalog' and public.is_admin());
drop policy if exists "catalog admin update" on storage.objects;
create policy "catalog admin update" on storage.objects for update to authenticated using (bucket_id = 'catalog' and public.is_admin());
drop policy if exists "catalog admin delete" on storage.objects;
create policy "catalog admin delete" on storage.objects for delete to authenticated using (bucket_id = 'catalog' and public.is_admin());

-- ============================================================
-- Para dar acceso de administrador a un usuario (creado en Authentication > Users):
--   insert into public.admins (user_id, email)
--   select id, email from auth.users where email = 'TU_EMAIL';
-- ============================================================
