-- MY UNIVERSE family workspace: safe, idempotent setup
-- Run this whole file in Supabase SQL Editor (project my-universe-platform).
create extension if not exists pgcrypto;

create table if not exists public.family_tasks (
 id uuid primary key default gen_random_uuid(),
 parent_id uuid not null references auth.users(id) on delete cascade,
 child_id uuid not null references auth.users(id) on delete cascade,
 task_type text not null check(task_type in ('school','chore')),
 title text not null,
 details text not null default '',
 due_date date not null default current_date,
 reward_points integer not null default 0 check(reward_points between 0 and 1000),
 created_at timestamptz not null default now()
);
create index if not exists family_tasks_child_date_idx on public.family_tasks(child_id,due_date);
create table if not exists public.family_task_submissions (
 id uuid primary key default gen_random_uuid(),
 task_id uuid not null unique references public.family_tasks(id) on delete cascade,
 child_id uuid not null references auth.users(id) on delete cascade,
 status text not null default 'submitted' check(status in ('submitted','approved','needs_work')),
 submitted_at timestamptz not null default now(),
 reviewed_at timestamptz,
 parent_note text
);
create table if not exists public.family_bonuses (
 id uuid primary key default gen_random_uuid(),
 parent_id uuid not null references auth.users(id) on delete cascade,
 child_id uuid not null references auth.users(id) on delete cascade,
 points integer not null check(points between 1 and 1000),
 reason text not null,
 created_at timestamptz not null default now()
);
create table if not exists public.family_messages (
 id uuid primary key default gen_random_uuid(),
 sender_id uuid not null references auth.users(id) on delete cascade,
 receiver_id uuid not null references auth.users(id) on delete cascade,
 message_type text not null default 'message' check(message_type in ('message','question','answer')),
 body text not null check(length(body) between 1 and 2000),
 reply_to uuid references public.family_messages(id) on delete set null,
 created_at timestamptz not null default now(),
 read_at timestamptz
);
create index if not exists family_messages_pair_idx on public.family_messages(sender_id,receiver_id,created_at);

alter table public.family_tasks enable row level security;
alter table public.family_task_submissions enable row level security;
alter table public.family_bonuses enable row level security;
alter table public.family_messages enable row level security;

drop policy if exists "family tasks parent manage" on public.family_tasks;
create policy "family tasks parent manage" on public.family_tasks for all to authenticated
using(parent_id=auth.uid() and public.is_linked_parent(child_id))
with check(parent_id=auth.uid() and public.is_linked_parent(child_id));
drop policy if exists "family tasks child read" on public.family_tasks;
create policy "family tasks child read" on public.family_tasks for select to authenticated using(child_id=auth.uid());

drop policy if exists "task submission child insert" on public.family_task_submissions;
create policy "task submission child insert" on public.family_task_submissions for insert to authenticated
with check(child_id=auth.uid() and exists(select 1 from public.family_tasks t where t.id=task_id and t.child_id=auth.uid()));
drop policy if exists "task submission child read" on public.family_task_submissions;
create policy "task submission child read" on public.family_task_submissions for select to authenticated using(child_id=auth.uid());
drop policy if exists "task submission parent read" on public.family_task_submissions;
create policy "task submission parent read" on public.family_task_submissions for select to authenticated
using(exists(select 1 from public.family_tasks t where t.id=task_id and t.parent_id=auth.uid()));
drop policy if exists "task submission parent review" on public.family_task_submissions;
create policy "task submission parent review" on public.family_task_submissions for update to authenticated
using(exists(select 1 from public.family_tasks t where t.id=task_id and t.parent_id=auth.uid()))
with check(exists(select 1 from public.family_tasks t where t.id=task_id and t.parent_id=auth.uid()));
drop policy if exists "task submission child resubmit" on public.family_task_submissions;
create policy "task submission child resubmit" on public.family_task_submissions for update to authenticated
using(child_id=auth.uid()) with check(child_id=auth.uid() and status='submitted');

drop policy if exists "bonuses parent insert" on public.family_bonuses;
create policy "bonuses parent insert" on public.family_bonuses for insert to authenticated
with check(parent_id=auth.uid() and public.is_linked_parent(child_id));
drop policy if exists "bonuses parent read" on public.family_bonuses;
create policy "bonuses parent read" on public.family_bonuses for select to authenticated using(parent_id=auth.uid());
drop policy if exists "bonuses child read" on public.family_bonuses;
create policy "bonuses child read" on public.family_bonuses for select to authenticated using(child_id=auth.uid());

drop policy if exists "messages participants read" on public.family_messages;
create policy "messages participants read" on public.family_messages for select to authenticated
using(sender_id=auth.uid() or receiver_id=auth.uid());
drop policy if exists "messages sender insert" on public.family_messages;
create policy "messages sender insert" on public.family_messages for insert to authenticated
with check(sender_id=auth.uid() and exists(
 select 1 from public.parent_child_links l
 where (l.parent_id=auth.uid() and l.child_id=receiver_id)
    or (l.child_id=auth.uid() and l.parent_id=receiver_id)
));
drop policy if exists "messages receiver mark read" on public.family_messages;
create policy "messages receiver mark read" on public.family_messages for update to authenticated
using(receiver_id=auth.uid()) with check(receiver_id=auth.uid());

grant select,insert,update,delete on public.family_tasks to authenticated;
grant select,insert,update on public.family_task_submissions to authenticated;
grant select,insert on public.family_bonuses to authenticated;
grant select,insert,update on public.family_messages to authenticated;

-- Tell PostgREST to refresh its schema cache after creating the tables.
notify pgrst, 'reload schema';
