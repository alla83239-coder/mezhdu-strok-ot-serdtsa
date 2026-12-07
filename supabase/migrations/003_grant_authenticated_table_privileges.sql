-- 003: grant SQL privileges to authenticated users.
-- Row Level Security policies remain the boundary between users' records.
grant usage on schema public to authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select on table public.parent_child_links to authenticated;
grant select, insert, update, delete on table public.user_app_data to authenticated;
grant select, insert on table public.usage_events to authenticated;
grant select on table public.admin_users to authenticated;

-- The identity sequence used by usage_events may require explicit access
-- depending on how the table was originally created.
grant usage, select on all sequences in schema public to authenticated;
