-- Prevent authenticated users from granting themselves parent/admin roles.
create or replace function public.guard_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    if not exists (select 1 from public.admin_users where user_id = auth.uid()) then
      new.role := 'user';
    end if;
  elsif new.role is distinct from old.role then
    if not exists (select 1 from public.admin_users where user_id = auth.uid()) then
      raise exception 'role changes require administrator approval';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role on public.profiles;
create trigger protect_profile_role
before insert or update of role on public.profiles
for each row execute function public.guard_profile_role();
