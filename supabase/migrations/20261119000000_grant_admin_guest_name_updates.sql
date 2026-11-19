-- Admin guest name corrections use the server-only service_role client.
grant update on table public.guests to service_role;
