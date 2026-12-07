-- MY UNIVERSE: remove the prototype Secret Kitchen chores that were
-- mistakenly published into the child's everyday task list.
-- This deletes only rows carrying the dedicated prototype marker.
delete from public.family_tasks
where task_type = 'chore'
  and details like 'MYU_SECRET_KITCHEN_V1:%';
notify pgrst, 'reload schema';
