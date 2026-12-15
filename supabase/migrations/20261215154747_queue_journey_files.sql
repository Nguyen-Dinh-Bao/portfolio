create table public.journey_cleanup (
  storage_path text primary key,
  queued_at timestamptz not null default now()
);
alter table public.journey_cleanup enable row level security;
revoke all on public.journey_cleanup from anon, authenticated;
grant select, delete on public.journey_cleanup to authenticated;
create policy "Owner cleanup" on public.journey_cleanup for all to authenticated
using (exists (select 1 from public.profiles where id = auth.uid() and role='owner'));

create function public.queue_replaced_journey_file()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if old.storage_path is not null and
    (tg_op = 'DELETE' or old.storage_path is distinct from new.storage_path) then
    insert into public.journey_cleanup (storage_path) values (old.storage_path)
      on conflict do nothing;
  end if;
  return null;
end;
$$;
revoke all on function public.queue_replaced_journey_file() from public, anon, authenticated;
create trigger queue_journey_file after delete or update of storage_path on public.journey_images
for each row execute function public.queue_replaced_journey_file();
