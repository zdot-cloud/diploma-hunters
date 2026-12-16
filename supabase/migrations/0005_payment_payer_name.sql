-- Store payer name entered during checkout payment submission
alter table public.payments
  add column if not exists payer_name text;
