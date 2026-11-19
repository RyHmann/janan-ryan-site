create function public.update_admin_guest_display(
  p_household_id uuid,
  p_guest_id uuid,
  p_full_name text,
  p_display_name text
)
returns void
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
begin
  if nullif(trim(p_full_name), '') is null
    or char_length(trim(p_full_name)) > 200
    or nullif(trim(p_display_name), '') is null
    or char_length(trim(p_display_name)) > 200 then
    raise exception 'Invalid guest display details';
  end if;

  update public.households
  set display_name = trim(p_display_name)
  where id = p_household_id;

  if not found then
    raise exception 'Household not found';
  end if;

  update public.guests
  set full_name = trim(p_full_name)
  where id = p_guest_id
    and household_id = p_household_id;

  if not found then
    raise exception 'Guest not found';
  end if;
end;
$$;

revoke all on function public.update_admin_guest_display(uuid, uuid, text, text) from public, anon, authenticated;
grant execute on function public.update_admin_guest_display(uuid, uuid, text, text) to service_role;
