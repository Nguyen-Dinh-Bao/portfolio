alter table public.journey_images
  add column category text not null default 'others'
  check (category in ('high-school', 'college', 'career', 'others'));

create index journey_images_category_order
  on public.journey_images (category, sort_order, created_at, id);

-- Reorder adjacent posts atomically, respecting the caller's existing RLS policies.
create function public.move_journey_image(image_id uuid, direction integer)
returns void language plpgsql security invoker set search_path = '' as $$
declare
  section text;
  ids uuid[];
  position_in_section integer;
begin
  if direction is null or direction not in (-1, 1) or not exists (
    select 1 from public.profiles where id = auth.uid() and role = 'owner'
  ) then raise exception 'Invalid move'; end if;
  select category into strict section from public.journey_images where id = image_id;
  perform pg_advisory_xact_lock(hashtext(section));
  select array_agg(id order by sort_order, created_at, id) into ids
    from public.journey_images where category = section;
  position_in_section := array_position(ids, image_id);
  if ids[position_in_section + direction] is null then return; end if;
  update public.journey_images i
  set sort_order = case
    when n = position_in_section then n + direction
    when n = position_in_section + direction then n - direction
    else n end
  from unnest(ids) with ordinality as ordered(item_id, n)
  where i.id = item_id and i.category = section;
end;
$$;
revoke all on function public.move_journey_image(uuid, integer) from public, anon;
grant execute on function public.move_journey_image(uuid, integer) to authenticated;
