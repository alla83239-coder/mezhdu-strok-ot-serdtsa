-- Replace pgcrypto-dependent random byte generation with PostgreSQL's
-- built-in gen_random_uuid(), so invite creation works without pgcrypto.
create or replace function public.create_parent_child_invite()
returns table(invite_code text, expires_at timestamptz)
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_code text;
begin
  if auth.uid() is null then
    raise exception 'authentication required';
  end if;

  update public.parent_child_invites as invite
     set expires_at = now()
   where invite.parent_id = auth.uid()
     and invite.redeemed_at is null
     and invite.expires_at > now();

  loop
    v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    exit when not exists (
      select 1
        from public.parent_child_invites as existing_invite
       where existing_invite.invite_code = v_code
    );
  end loop;

  insert into public.parent_child_invites(parent_id, invite_code)
  values (auth.uid(), v_code);

  return query
    select v_code, now() + interval '48 hours';
end;
$$;

grant execute on function public.create_parent_child_invite() to authenticated;
notify pgrst, 'reload schema';
