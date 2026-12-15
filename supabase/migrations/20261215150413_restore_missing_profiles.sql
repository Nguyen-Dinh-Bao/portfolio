-- Restore only missing profiles whose original username is available.
insert into public.profiles (id, username, email, bio, role)
select u.id, u.raw_user_meta_data->>'username', u.email, '', 'user'
from auth.users u
where u.email_confirmed_at is not null and u.deleted_at is null
  and u.email is not null
  and u.raw_user_meta_data->>'username' ~ '^[A-Za-z0-9_.-]{3,30}$'
  and not exists (select 1 from public.profiles p where p.id = u.id)
on conflict do nothing;
