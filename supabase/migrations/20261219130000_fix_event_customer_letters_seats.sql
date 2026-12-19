-- Javítás: a claim_event_customer_letters a seats oszlopot integerként adja vissza, de az event_registrations.seats
-- smallint, ezért a RETURN QUERY minden futáskor „structure of query does not match function result type” hibát adott
-- (a résztvevői emlékeztető és köszönőlevél nem ment volna ki). A hiba miatt a hívás visszagörgetett, így levél nem
-- maradt el: 2026. december 19-én nem volt esedékes résztvevői levél. Csak a típuskonverzió változik (r.seats::integer).
create or replace function public.claim_event_customer_letters(p_kind text, p_limit integer)
returns table (registration_id uuid, email text, first_name text, guest_name text, seats integer,
               event_id uuid, event_kind text, title text, description text, starts_at timestamptz,
               ends_at timestamptz, location text, is_online boolean)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  if p_kind is null or p_kind not in ('reminder', 'thanks') then
    raise exception 'Ismeretlen levéltípus.' using errcode = 'P0001';
  end if;
  if extract(hour from now() at time zone 'Europe/Budapest') not between 8 and 19 then
    return;
  end if;
  return query
  with due as (
    select r.id
      from public.event_registrations r
      join public.events e on e.id = r.event_id
     where r.status = 'confirmed'
       and r.guest_email is not null
       and r.confirmation_sent_at is not null
       and e.cancelled_at is null
       and e.kind in ('nyilt_est', 'kepzes')
       and case p_kind
             when 'reminder' then r.reminder_sent_at is null
                  and e.starts_at between now() + interval '3 hours' and now() + interval '48 hours'
                  and r.created_at < e.starts_at - interval '72 hours'
             else r.thanks_sent_at is null
                  and coalesce(e.ends_at, e.starts_at + interval '3 hours')
                      between now() - interval '7 days' and now() - interval '12 hours'
           end
     order by e.starts_at
     limit greatest(p_limit, 0)
     for update of r skip locked
  )
  update public.event_registrations r
     set reminder_sent_at = case when p_kind = 'reminder' then now() else r.reminder_sent_at end,
         thanks_sent_at   = case when p_kind = 'thanks' then now() else r.thanks_sent_at end
    from due, public.events e
   where r.id = due.id and e.id = r.event_id
  returning r.id, r.guest_email,
            coalesce(nullif(btrim(r.guest_first_name), ''), split_part(btrim(coalesce(r.guest_name, '')), ' ', -1)),
            r.guest_name, r.seats::integer, e.id, e.kind::text, e.title, e.description, e.starts_at, e.ends_at, e.location,
            e.is_online;
end;
$$;
