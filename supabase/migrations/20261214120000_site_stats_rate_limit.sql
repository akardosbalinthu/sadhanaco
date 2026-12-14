-- Kéréskorlát a saját mérésre (audit, 2026. december 14.): egy látogatói azonosítótól (napi HMAC-kivonat) óránként
-- legfeljebb 300 oldalmegtekintés és 600 esemény kerül az adatbázisba; ami ezen felül érkezik, csendben elvész.
-- Egy valódi látogató ezt nem éri el, egy ismételt hívásokkal próbálkozó ügyfél viszont nem tudja telíteni a táblákat,
-- és nem hamisíthatja nagy tételben a statisztikát. A korlát az adatbázisban van, így minden kiszolgálópéldányra egyformán érvényes.

create index if not exists site_events_visitor_idx on public.site_events (visitor, at desc);

create or replace function public.record_page_view(
  p_id uuid, p_visitor text, p_path text, p_title text, p_ref_host text, p_ref_path text,
  p_utm_source text, p_utm_medium text, p_utm_campaign text, p_country text, p_device text, p_browser text, p_os text
)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare v_session uuid;
begin
  perform public._require_service_role();
  if (select count(*) from (select 1 from public.site_views v
        where v.visitor = p_visitor and v.at > now() - interval '1 hour' limit 300) c) >= 300 then
    return;
  end if;
  select v.session into v_session from public.site_views v
   where v.visitor = p_visitor and v.at > now() - interval '30 minutes'
   order by v.at desc limit 1;
  insert into public.site_views (id, visitor, session, is_entry, path, title, ref_host, ref_path,
                                 utm_source, utm_medium, utm_campaign, country, device, browser, os)
  values (p_id, p_visitor, coalesce(v_session, gen_random_uuid()), v_session is null, left(p_path, 300), left(p_title, 200),
          left(p_ref_host, 200), left(p_ref_path, 300), left(p_utm_source, 100), left(p_utm_medium, 100), left(p_utm_campaign, 100),
          left(p_country, 2), p_device, p_browser, p_os)
  on conflict (id) do nothing;
end;
$$;

create or replace function public.record_site_event(p_visitor text, p_path text, p_name text, p_label text, p_value double precision)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare v_session uuid;
begin
  perform public._require_service_role();
  if (select count(*) from (select 1 from public.site_events e
        where e.visitor = p_visitor and e.at > now() - interval '1 hour' limit 600) c) >= 600 then
    return;
  end if;
  select v.session into v_session from public.site_views v
   where v.visitor = p_visitor and v.at > now() - interval '30 minutes'
   order by v.at desc limit 1;
  insert into public.site_events (visitor, session, path, name, label, value)
  values (p_visitor, v_session, left(p_path, 300), left(p_name, 80), left(p_label, 300), p_value);
end;
$$;

-- A jogosultságok a függvény cseréjekor megmaradnak; a biztonság kedvéért újra rögzítve.
revoke execute on function public.record_page_view(uuid, text, text, text, text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
revoke execute on function public.record_site_event(text, text, text, text, double precision) from public, anon, authenticated;
grant execute on function public.record_page_view(uuid, text, text, text, text, text, text, text, text, text, text, text, text) to service_role;
grant execute on function public.record_site_event(text, text, text, text, double precision) to service_role;
