-- Diploma Hunters — initial schema
-- Run in Supabase SQL Editor (or `supabase db push`).
-- Requires the Supabase `auth`, `storage` and `pgcrypto` extensions (enabled by default).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'order_status') then
    create type public.order_status as enum ('pending', 'approved', 'rejected');
  end if;
end $$;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  phone text,
  avatar_url text,
  is_suspended boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_email_idx on public.profiles (lower(email));

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  price_bdt integer not null check (price_bdt >= 0),
  category text not null default 'Engineering',
  cover_url text,
  file_path text,
  preview_path text,
  file_size_bytes bigint,
  page_count integer,
  edition text,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_active_idx on public.products (is_active, sort_order);
create index if not exists products_category_idx on public.products (category);
create index if not exists products_featured_idx on public.products (is_featured) where is_active;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  amount_bdt integer not null check (amount_bdt >= 0),
  status public.order_status not null default 'pending',
  admin_note text,
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists orders_user_idx on public.orders (user_id, created_at desc);
create index if not exists orders_status_idx on public.orders (status, created_at desc);
create unique index if not exists orders_one_pending_per_product
  on public.orders (user_id, product_id) where status = 'pending';

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders (id) on delete cascade,
  method text not null check (method in ('bkash', 'nagad')),
  transaction_id text not null,
  sender_number text not null,
  created_at timestamptz not null default now()
);

create unique index if not exists payments_transaction_unique
  on public.payments (method, lower(transaction_id));

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create index if not exists purchases_user_idx on public.purchases (user_id, created_at desc);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Helper functions
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_roles where user_id = auth.uid()
  );
$$;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
for each row execute function public.touch_updated_at();

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
for each row execute function public.touch_updated_at();

drop trigger if exists site_settings_touch on public.site_settings;
create trigger site_settings_touch before update on public.site_settings
for each row execute function public.touch_updated_at();

-- Create a profile for every new auth user
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, ''),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Students may edit their own name/phone/avatar but never privilege fields.
create or replace function public.protect_profile_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    new.id = old.id;
    new.email = old.email;
    new.is_suspended = old.is_suspended;
    new.created_at = old.created_at;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect on public.profiles;
create trigger profiles_protect before update on public.profiles
for each row execute function public.protect_profile_columns();

-- Orders are always created with server-derived amount, pending status and
-- basic abuse protection.
create or replace function public.prepare_order_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_price integer;
  v_active boolean;
begin
  select price_bdt, is_active into v_price, v_active
  from public.products where id = new.product_id;

  if v_price is null or v_active is not true then
    raise exception 'This PDF is not available for purchase.';
  end if;

  if not exists (
    select 1 from public.profiles
    where id = new.user_id and is_suspended = false
  ) then
    raise exception 'This account cannot place orders.';
  end if;

  if (
    select count(*) from public.orders
    where user_id = new.user_id and created_at > now() - interval '1 hour'
  ) >= 8 then
    raise exception 'Too many order attempts. Please try again later.';
  end if;

  new.amount_bdt = v_price;
  new.status = 'pending';
  new.admin_note = null;
  new.reviewed_by = null;
  new.reviewed_at = null;
  new.created_at = now();
  return new;
end;
$$;

drop trigger if exists orders_prepare on public.orders;
create trigger orders_prepare before insert on public.orders
for each row execute function public.prepare_order_insert();

-- Payment rows can only be attached to the user's own pending order.
create or replace function public.protect_payment_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_owner uuid;
  v_status public.order_status;
begin
  select user_id, status into v_owner, v_status
  from public.orders where id = new.order_id;

  if v_owner is null or v_owner <> auth.uid() then
    raise exception 'Invalid order.';
  end if;
  if v_status <> 'pending' then
    raise exception 'This order has already been reviewed.';
  end if;
  new.method = lower(new.method);
  new.transaction_id = trim(new.transaction_id);
  new.sender_number = trim(new.sender_number);
  return new;
end;
$$;

drop trigger if exists payments_protect on public.payments;
create trigger payments_protect before insert on public.payments
for each row execute function public.protect_payment_insert();

-- Atomic admin review functions. Authorization is enforced inside the DB.
create or replace function public.approve_order(p_order_id uuid, p_note text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  o public.orders;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  select * into o from public.orders where id = p_order_id for update;
  if o.id is null then
    raise exception 'Order not found.';
  end if;
  if o.status <> 'pending' then
    raise exception 'This order has already been reviewed.';
  end if;

  update public.orders
  set status = 'approved',
      admin_note = coalesce(nullif(trim(p_note), ''), admin_note),
      reviewed_by = auth.uid(),
      reviewed_at = now()
  where id = p_order_id;

  insert into public.purchases (user_id, product_id, order_id)
  values (o.user_id, o.product_id, o.id)
  on conflict (user_id, product_id) do update set order_id = excluded.order_id;
end;
$$;

create or replace function public.reject_order(p_order_id uuid, p_note text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  o public.orders;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  select * into o from public.orders where id = p_order_id for update;
  if o.id is null then
    raise exception 'Order not found.';
  end if;
  if o.status <> 'pending' then
    raise exception 'This order has already been reviewed.';
  end if;

  update public.orders
  set status = 'rejected',
      admin_note = coalesce(nullif(trim(p_note), ''), admin_note),
      reviewed_by = auth.uid(),
      reviewed_at = now()
  where id = p_order_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.admin_roles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.payments enable row level security;
alter table public.purchases enable row level security;
alter table public.site_settings enable row level security;

-- profiles
drop policy if exists "profiles select own or admin" on public.profiles;
create policy "profiles select own or admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles update own or admin" on public.profiles;
create policy "profiles update own or admin" on public.profiles
  for update using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- admin_roles: never writable by students.
drop policy if exists "admin_roles read own or admin" on public.admin_roles;
create policy "admin_roles read own or admin" on public.admin_roles
  for select using (auth.uid() = user_id or public.is_admin());

-- products
drop policy if exists "products public read active" on public.products;
create policy "products public read active" on public.products
  for select using (is_active = true or public.is_admin());

drop policy if exists "products admin write" on public.products;
create policy "products admin write" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

-- orders
drop policy if exists "orders select own or admin" on public.orders;
create policy "orders select own or admin" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists "orders insert own pending" on public.orders;
create policy "orders insert own pending" on public.orders
  for insert with check (auth.uid() = user_id and status = 'pending');

drop policy if exists "orders admin update" on public.orders;
create policy "orders admin update" on public.orders
  for update using (public.is_admin()) with check (public.is_admin());

-- payments
drop policy if exists "payments select own or admin" on public.payments;
create policy "payments select own or admin" on public.payments
  for select using (
    public.is_admin()
    or exists (
      select 1 from public.orders o
      where o.id = payments.order_id and o.user_id = auth.uid()
    )
  );

drop policy if exists "payments insert own pending order" on public.payments;
create policy "payments insert own pending order" on public.payments
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = payments.order_id
        and o.user_id = auth.uid()
        and o.status = 'pending'
    )
  );

drop policy if exists "payments admin update" on public.payments;
create policy "payments admin update" on public.payments
  for update using (public.is_admin()) with check (public.is_admin());

-- purchases
drop policy if exists "purchases select own or admin" on public.purchases;
create policy "purchases select own or admin" on public.purchases
  for select using (auth.uid() = user_id or public.is_admin());

-- site_settings: public read, admin write
drop policy if exists "site_settings public read" on public.site_settings;
create policy "site_settings public read" on public.site_settings
  for select using (true);

drop policy if exists "site_settings admin write" on public.site_settings;
create policy "site_settings admin write" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Privileges for the review RPCs
-- ---------------------------------------------------------------------------
revoke all on function public.approve_order(uuid, text) from public, anon;
revoke all on function public.reject_order(uuid, text) from public, anon;
grant execute on function public.approve_order(uuid, text) to authenticated;
grant execute on function public.reject_order(uuid, text) to authenticated;

-- ---------------------------------------------------------------------------
-- Storage
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('pdfs', 'pdfs', false, 26214400, array['application/pdf']),
  ('previews', 'previews', false, 10485760, array['application/pdf']),
  ('covers', 'covers', true, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Public read for cover art only.
drop policy if exists "covers public read" on storage.objects;
create policy "covers public read" on storage.objects
  for select using (bucket_id = 'covers');

-- Only admins may write files directly. Signed upload URLs generated by the
-- server with the service role are the normal upload path.
drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('covers', 'pdfs', 'previews') and public.is_admin());

drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects
  for update to authenticated
  using (bucket_id in ('covers', 'pdfs', 'previews') and public.is_admin());

drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id in ('covers', 'pdfs', 'previews') and public.is_admin());

-- ---------------------------------------------------------------------------
-- Default settings
-- ---------------------------------------------------------------------------
insert into public.site_settings (key, value)
values (
  'site',
  jsonb_build_object(
    'brandName', 'Diploma Hunters',
    'tagline', 'First Semester PDF Notes, Built for Diploma Students',
    'heroEyebrow', 'For Polytechnic Diploma · 1st Year 1st Semester',
    'heroHeading', 'First semester, sorted.',
    'heroSubheading', 'Handwritten-quality, exam-focused PDF notes curated by Diploma Hunters. Clear concepts, solved examples and previous-year questions — delivered instantly after approval.',
    'announcement', 'New 2026 edition notes are live — save hours of note-making today.',
    'contactEmail', 'diplomahunters@gmail.com',
    'contactPhone', '+880 1XXX-XXXXXX',
    'contactAddress', 'Dhaka, Bangladesh',
    'bkashNumber', '01700-000000',
    'nagadNumber', '01700-000000',
    'paymentInstructions', 'Send the exact amount to the bKash or Nagad number above using the Send Money option. Copy the Transaction ID (TrxID) from the confirmation SMS and submit it with your order. Access is unlocked after admin verification, usually within a few hours.',
    'socialLinks', jsonb_build_object(
      'youtube', 'https://www.youtube.com/@Diplomahunters',
      'facebook', 'https://www.facebook.com/DiplomaHunters',
      'telegram', 'https://t.me/DiplomaHunters',
      'instagram', 'https://www.instagram.com/DiplomaHunters'
    )
  )
)
on conflict (key) do nothing;
