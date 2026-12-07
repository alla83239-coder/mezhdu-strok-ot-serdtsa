-- MY UNIVERSE: secure parent-child invitation flow
create table if not exists public.parent_child_invites (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references auth.users(id) on delete cascade,
  invite_code text not null unique,
  expires_at timestamptz not null default now() + interval '48 hours',
  redeemed_by uuid references auth.users(id) on delete set null,
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.parent_child_invites enable row level security;
revoke all on public.parent_child_invites from anon, authenticated;

create or replace function public.create_parent_child_invite()
returns table(invite_code text, expires_at timestamptz)
language plpgsql security definer set search_path=public,auth as $$
declare v_code text;
begin
  if auth.uid() is null then raise exception 'authentication required'; end if;
  update public.parent_child_invites set expires_at=now()
    where parent_id=auth.uid() and redeemed_at is null and expires_at>now();
  loop
    v_code := upper(substr(encode(gen_random_bytes(6),'hex'),1,8));
    exit when not exists(select 1 from public.parent_child_invites i where i.invite_code=v_code);
  end loop;
  insert into public.parent_child_invites(parent_id,invite_code)
    values(auth.uid(),v_code);
  return query select v_code, now()+interval '48 hours';
end; $$;

create or replace function public.redeem_parent_child_invite(p_invite_code text)
returns boolean
language plpgsql security definer set search_path=public,auth as $$
declare v_parent uuid; v_child uuid := auth.uid();
begin
  if v_child is null then raise exception 'authentication required'; end if;
  select parent_id into v_parent from public.parent_child_invites
    where invite_code=upper(trim(p_invite_code))
      and redeemed_at is null and expires_at>now()
    for update;
  if v_parent is null then raise exception 'Код недействителен или срок его действия истёк'; end if;
  if v_parent=v_child then raise exception 'Нельзя связать аккаунт с самим собой'; end if;
  if exists(select 1 from public.parent_child_links where child_id=v_child and parent_id<>v_parent) then
    raise exception 'Этот детский аккаунт уже связан с другим родительским аккаунтом';
  end if;
  insert into public.parent_child_links(parent_id,child_id) values(v_parent,v_child)
    on conflict(parent_id,child_id) do nothing;
  update public.parent_child_invites set redeemed_by=v_child,redeemed_at=now()
    where invite_code=upper(trim(p_invite_code));
  return true;
end; $$;

grant execute on function public.create_parent_child_invite() to authenticated;
grant execute on function public.redeem_parent_child_invite(text) to authenticated;
notify pgrst, 'reload schema';
