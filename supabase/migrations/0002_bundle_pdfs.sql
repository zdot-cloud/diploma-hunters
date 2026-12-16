-- Add multi-PDF bundle support to products
alter table public.products
  add column if not exists bundle_pdfs jsonb not null default '[]'::jsonb;
