-- Shared schema for MY UNIVERSE and the general diary. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text, role text not null default 'user' check (role in ('user','parent','child','admin')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.parent_child_links (
 parent_id uuid not null references public.profiles(id) on delete cascade,
 child_id uuid not null references public.profiles(id) on delete cascade,
 created_at timestamptz not null default now(), primary key(parent_id,child_id), check(parent_id<>child_id)
);
create table if not exists public.user_app_data (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references public.profiles(id) on delete cascade,
 app_code text not null check(app_code in ('my-universe','general-diary')),
 data_key text not null, payload jsonb not null default '{}'::jsonb,
 access_level text not null default 'private' check(access_level in ('private','progress')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(owner_id,app_code,data_key)
);
create index if not exists user_app_data_owner_app_idx on public.user_app_data(owner_id,app_code);
-- Analytics deliberately store no diary content.
create table if not exists public.usage_events (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete cascade,
 app_code text not null check(app_code in ('my-universe','general-diary')),
 event_name text not null, created_at timestamptz not null default now()
);
create index if not exists usage_events_created_idx on public.usage_events(created_at);
create index if not exists usage_events_user_idx on public.usage_events(user_id,created_at);
create table if not exists public.admin_users (
 user_id uuid primary key references public.profiles(id) on delete cascade, created_at timestamptz not null default now()
);
create or replace function public.is_linked_parent(target_child uuid) returns boolean
language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.parent_child_links where parent_id=auth.uid() and child_id=target_child);
$$;
create or replace function public.is_platform_admin() returns boolean
language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.admin_users where user_id=auth.uid());
$$;
alter table public.profiles enable row level security;
alter table public.parent_child_links enable row level security;
alter table public.user_app_data enable row level security;
alter table public.usage_events enable row level security;
alter table public.admin_users enable row level security;
drop policy if exists "profile read self" on public.profiles;
create policy "profile read self" on public.profiles for select to authenticated
using(id=auth.uid() or exists(select 1 from public.parent_child_links l where l.parent_id=auth.uid() and l.child_id=id));
drop policy if exists "profile insert self" on public.profiles;
create policy "profile insert self" on public.profiles for insert to authenticated with check(id=auth.uid());
drop policy if exists "profile update self" on public.profiles;
create policy "profile update self" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());
drop policy if exists "links visible to participants" on public.parent_child_links;
create policy "links visible to participants" on public.parent_child_links for select to authenticated using(parent_id=auth.uid() or child_id=auth.uid());
-- Parent-child links are provisioned manually after verifying both accounts.
drop policy if exists "data owner full access" on public.user_app_data;
create policy "data owner full access" on public.user_app_data for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
drop policy if exists "parent reads child progress only" on public.user_app_data;
create policy "parent reads child progress only" on public.user_app_data for select to authenticated
using(app_code='my-universe' and access_level='progress' and public.is_linked_parent(owner_id));
drop policy if exists "events owner read" on public.usage_events;
create policy "events owner read" on public.usage_events for select to authenticated using(user_id=auth.uid());
drop policy if exists "events owner insert" on public.usage_events;
create policy "events owner insert" on public.usage_events for insert to authenticated with check(user_id=auth.uid());
drop policy if exists "admin list self" on public.admin_users;
create policy "admin list self" on public.admin_users for select to authenticated using(user_id=auth.uid());
create or replace function public.get_usage_summary()
returns table(total_users bigint,active_today bigint,active_7_days bigint,active_30_days bigint,new_users_30_days bigint,events_30_days bigint)
language plpgsql stable security definer set search_path=public as $$
begin
 if not public.is_platform_admin() then raise exception 'not authorized'; end if;
 return query select
 (select count(*) from public.profiles),
 (select count(distinct user_id) from public.usage_events where created_at>=date_trunc('day',now())),
 (select count(distinct user_id) from public.usage_events where created_at>=now()-interval '7 days'),
 (select count(distinct user_id) from public.usage_events where created_at>=now()-interval '30 days'),
 (select count(*) from public.profiles where created_at>=now()-interval '30 days'),
 (select count(*) from public.usage_events where created_at>=now()-interval '30 days');
end; $$;
grant execute on function public.get_usage_summary() to authenticated;
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,display_name) values(new.id,coalesce(new.raw_user_meta_data->>'display_name','')) on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
