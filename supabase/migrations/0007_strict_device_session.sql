-- Add strict session_version for instant global session invalidation on ban/unban
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS session_version integer NOT NULL DEFAULT 1;

CREATE OR REPLACE FUNCTION public.protect_profile_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
begin
  if current_user in ('postgres', 'supabase_admin', 'service_role')
     or coalesce(current_setting('request.jwt.claim.role', true), '') = 'service_role'
     or public.is_admin() then
    return new;
  end if;

  new.id = old.id;
  new.email = old.email;
  new.is_suspended = old.is_suspended;
  new.active_device_id = old.active_device_id;
  new.ban_reason = old.ban_reason;
  new.device_locked_at = old.device_locked_at;
  new.session_version = old.session_version;
  new.created_at = old.created_at;
  return new;
end;
$$;
