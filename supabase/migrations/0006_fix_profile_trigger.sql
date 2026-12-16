-- Allow service_role & admin to update ban/device-lock columns while protecting them from student edits
create or replace function public.protect_profile_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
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
  new.created_at = old.created_at;
  return new;
end;
$$;
