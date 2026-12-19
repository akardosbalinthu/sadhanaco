-- CSP-jelentések tartós, összevont naplója (2026. december 19., 2. kör). A Vercel Hobby csomag a futási naplót csak egy
-- óráig őrzi, ezért a fő weboldal jelentő módú szkriptszabályának élesítéséhez (legalább két hét megfigyelés) az
-- adatbázisban gyűjtjük a jelzéseket: irány, letiltott gazdanév, oldal útvonala, mód. Személyes adat nincs benne.
-- A végpont nyilvános, ezért a tábla legfeljebb 5000 különböző sort tart, és 60 nap után törlődik.

create table if not exists public.csp_reports (
  fingerprint text primary key,
  directive   text not null,
  blocked     text not null,
  page        text not null,
  disposition text not null,
  hits        integer not null default 1,
  first_at    timestamptz not null default now(),
  last_at     timestamptz not null default now()
);
alter table public.csp_reports enable row level security;
alter table public.csp_reports force row level security;
create policy csp_reports_admin on public.csp_reports for select to authenticated using (public.is_admin());

create or replace function public.record_csp_report(p_directive text, p_blocked text, p_page text, p_disposition text)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_dir  text := left(coalesce(nullif(btrim(p_directive), ''), '-'), 40);
  v_blk  text := left(coalesce(nullif(btrim(p_blocked), ''), '-'), 80);
  v_page text := left(coalesce(nullif(btrim(p_page), ''), '-'), 120);
  v_disp text := left(coalesce(nullif(btrim(p_disposition), ''), '-'), 10);
  v_fp   text;
begin
  perform public._require_service_role();
  v_fp := encode(extensions.digest(v_dir || '|' || v_blk || '|' || v_page || '|' || v_disp, 'sha256'), 'hex');
  update public.csp_reports set hits = hits + 1, last_at = now() where fingerprint = v_fp;
  if found then return; end if;
  if (select count(*) from public.csp_reports) >= 5000 then return; end if;
  insert into public.csp_reports (fingerprint, directive, blocked, page, disposition)
  values (v_fp, v_dir, v_blk, v_page, v_disp)
  on conflict (fingerprint) do update set hits = public.csp_reports.hits + 1, last_at = now();
end;
$$;
revoke execute on function public.record_csp_report(text, text, text, text) from public, anon, authenticated;
grant execute on function public.record_csp_report(text, text, text, text) to service_role;

-- Megőrzés: a meglévő napi takarítás (purge-app-errors) a CSP-jelentéseket 60 nap után törli.
create or replace function public.purge_app_errors()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.app_errors where last_at < now() - interval '30 days';
  delete from public.csp_reports where last_at < now() - interval '60 days';
$$;
revoke execute on function public.purge_app_errors() from public, anon, authenticated;

-- Javítás: az admin felület olvasási joga a figyelési táblákra. A biztonsági megerősítés (20261215130000) óta az új
-- táblák nem kapnak alapértelmezett jogot, ezért az admin › Rendszer és › Adatvédelem oldal üres listát mutatott
-- („Nem volt hiba”) akkor is, ha volt tétel. A sorokat továbbra is az RLS szűri: csak admin látja őket.
grant select on public.app_errors, public.ops_heartbeats, public.ops_http_failures, public.gdpr_requests, public.csp_reports
  to authenticated;
