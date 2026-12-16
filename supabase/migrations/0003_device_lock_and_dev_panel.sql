-- Strict single-device lock & auto-ban tracking on profiles
alter table public.profiles
  add column if not exists active_device_id text,
  add column if not exists ban_reason text,
  add column if not exists device_locked_at timestamptz;
