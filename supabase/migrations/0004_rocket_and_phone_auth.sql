-- Allow Rocket payment method & store student department + terms consent
alter table public.payments
  drop constraint if exists payments_method_check;

alter table public.payments
  add constraint payments_method_check check (method in ('bkash', 'nagad', 'rocket'));

alter table public.profiles
  add column if not exists department text,
  add column if not exists agreed_terms boolean not null default false;
