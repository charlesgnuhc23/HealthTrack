-- HealthTrack schema (run in Supabase SQL editor or via CLI).
-- Adjust RLS policies to your auth model (staff vs customer).

create extension if not exists "pgcrypto";

-- Shops & staff
create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone_default text not null default 'Asia/Shanghai',
  created_at timestamptz not null default now()
);

create table if not exists public.staff_users (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'staff' check (role in ('owner', 'staff')),
  preferred_locale text,
  preferred_mass_unit text check (preferred_mass_unit in ('kg', 'lb')),
  created_at timestamptz not null default now(),
  unique (user_id)
);

-- Customers
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops (id) on delete cascade,
  auth_user_id uuid unique references auth.users (id) on delete set null,
  first_name text not null,
  last_name text not null,
  phone text,
  advisor_staff_id uuid references public.staff_users (id),
  three_month_goal text,
  shop_location_label text,
  class_day_of_week smallint,
  class_time_slot text check (class_time_slot in ('morning', 'evening')),
  height_cm numeric,
  birthday date,
  scale_code text check (scale_code in ('A', 'B')),
  program_started_at timestamptz,
  starting_weight_kg numeric,
  starting_fat_percent numeric,
  preferred_locale text,
  preferred_mass_unit text check (preferred_mass_unit in ('kg', 'lb')),
  archived_at timestamptz,
  created_at timestamptz not null default now()
);

-- Metrics catalog
create table if not exists public.metric_definitions (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  display_name text not null,
  unit text,
  is_active boolean not null default true
);

-- Measurements
create table if not exists public.measurements (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers (id) on delete cascade,
  metric_id uuid not null references public.metric_definitions (id),
  recorded_at timestamptz not null,
  value numeric not null,
  note text,
  entered_by_staff_id uuid references public.staff_users (id),
  created_at timestamptz not null default now()
);

create index if not exists measurements_customer_metric_time_idx
  on public.measurements (customer_id, metric_id, recorded_at desc);

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops (id) on delete cascade,
  name text not null,
  category text not null,
  sku text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.customer_product_usage (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  started_on date not null,
  ended_on date,
  note text,
  recorded_by_staff_id uuid references public.staff_users (id),
  created_at timestamptz not null default now()
);

-- RLS: enable and add policies matching your JWT claims (shop_id, customer_id).
alter table public.customers enable row level security;
alter table public.measurements enable row level security;
alter table public.products enable row level security;
alter table public.customer_product_usage enable row level security;

-- Example policy stubs (replace with auth.uid() joins to staff_users / customers):
-- create policy "staff read customers" on public.customers for select using (...);
