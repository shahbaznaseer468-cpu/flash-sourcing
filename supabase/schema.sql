-- Run this SQL once in your Supabase Dashboard -> SQL Editor -> New Query

create table if not exists public.site_settings (
  id integer primary key default 1,
  company_name text not null default 'FLASH SOURCING',
  tagline text not null default 'Source smart. Ship confidently.',
  announcement text not null default 'Your sourcing partner for product discovery and freight coordination',
  phone text not null default '0322 9344312',
  whatsapp text not null default '0322 9344312',
  email text not null default 'flashsourcingagency@gmail.com',
  address text not null default 'Flash Sourcing Agency, Lahore, Pakistan',
  map_query text not null default 'Lahore,Pakistan',
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id bigserial primary key,
  slug text not null unique,
  name text not null,
  short_name text not null,
  service_name text not null,
  eyebrow text not null default 'Product sourcing',
  short_tagline text not null default '',
  description text not null default '',
  image text not null default '',
  alt text not null default '',
  sourcing_note text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id bigserial primary key,
  category_slug text not null references public.categories(slug) on delete cascade on update cascade,
  name text not null,
  description text not null default '',
  image text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (public read-only, writes handled via server secret key)
alter table public.site_settings enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);

drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories" on public.categories for select using (true);

drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products for select using (true);
