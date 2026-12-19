-- Rendszeraudit javításai (2026. december 19., RENDSZERAUDIT_2026-12-19). Költségnövekedés nélküli lépések:
--   1. Stripe: visszatérítés rögzítése (B-2, P-2, BF-1), a nem saját és a régi események tartalmának törlése (L-2, G-2).
--   2. Megőrzés az adatkezelési tájékoztató szerint (G-2): jelentkezés és fizetési nyilatkozat az esemény után 1 évig,
--      a Stripe-esemény tartalma 90 napig.
--   3. Lejárt helytartások lezárása (L-4).
--   4. Admin-értesítések e-mailben (B-1, B-3): `emailed_at`, új típusok.
--   5. Üzemeltetési napló (E-1, L-3): a pg_net hívások hibái megmaradnak, napi összesítő a rendszerjelentéshez.
--   6. GDPR: érintetti törlés és adatkikérés (G-1), naplóval.
--   7. Indexek az ARM-táblák idegen kulcsain (L-5), a Tréning saját hozzájárulás-típusa (G-4).

-- -----------------------------------------------------------------------------
-- 1. Stripe: visszatérítés, tartalom törlése
-- -----------------------------------------------------------------------------
alter table public.invoices
  add column if not exists refunded_huf bigint not null default 0 check (refunded_huf >= 0),
  add column if not exists refunded_at  timestamptz;

alter table public.stripe_events alter column payload drop not null;

-- Egy feldolgozott esemény tartalmának törlése (a nem saját és a figyelmen kívül hagyott eseményeké azonnal).
create or replace function public.redact_stripe_event(p_id text)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.stripe_events set payload = null where id = p_id;
end;
$$;
revoke execute on function public.redact_stripe_event(text) from public, anon, authenticated;
grant execute on function public.redact_stripe_event(text) to service_role;

-- A Stripe-fiókot más termék (Okoskonyha) is használja: a már tárolt idegen és régi (tagsági) események tartalma törlődik.
update public.stripe_events
   set payload = null
 where payload is not null
   and coalesce(payload #>> '{data,object,metadata,kind}', '') not in ('open_evening_guest', 'training_guest');

-- Teljes visszatérítés: a jelentkezés lemondottá válik (a hely felszabadul, résztvevői levél nem megy), a továbblépő
-- sorozat leáll. Részleges visszatérítésnél csak a számlatétel változik (ezt a webhook intézi).
create or replace function public.registration_refunded(p_registration_id uuid)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_reg public.event_registrations;
begin
  perform public._require_service_role();
  update public.event_registrations
     set status = 'cancelled', cancelled_at = coalesce(cancelled_at, now()), hold_expires_at = null
   where id = p_registration_id and status <> 'cancelled'
  returning * into v_reg;
  if not found then
    select * into v_reg from public.event_registrations where id = p_registration_id;
    if not found then return false; end if;
  end if;
  update public.sequence_enrollments e
     set status = 'stopped', next_send_at = null
    from public.intro_subscribers s
   where s.id = e.subscriber_id
     and e.status = 'active'
     and e.sequence = 'utan:' || v_reg.event_id::text
     and lower(s.email) = lower(coalesce(v_reg.guest_email, ''));
  return true;
end;
$$;
revoke execute on function public.registration_refunded(uuid) from public, anon, authenticated;
grant execute on function public.registration_refunded(uuid) to service_role;

-- -----------------------------------------------------------------------------
-- 2. Megőrzés (az adatkezelési tájékoztató szerint)
-- -----------------------------------------------------------------------------
create or replace function public.purge_audit_retention()
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  -- A Stripe-esemény tartalma (név, e-mail-cím, cím) 90 nap után törlődik; az azonosító a duplikáció szűréséhez marad.
  update public.stripe_events set payload = null
   where payload is not null and received_at < now() - interval '90 days';
  -- A fizetési nyilatkozat (ÁSZF-elfogadás, IP-cím, böngésző) legfeljebb 1 évig: a jelentkezés mindig az esemény előtt
  -- történik, így a nyilatkozattól számított 1 év sosem több az eseménytől számított 1 évnél.
  delete from public.purchase_consents where consented_at < now() - interval '1 year';
  -- A jelentkezés (név, e-mail-cím, telefonszám, kísérő) az esemény után 1 évvel törlődik; a visszajelzés e-mail-cím
  -- nélkül megmarad (on delete set null), a számlatétel a számviteli törvény szerint külön marad meg.
  delete from public.event_invitations i
   using public.event_registrations r, public.events e
   where i.registration_id = r.id and r.event_id = e.id and e.starts_at < now() - interval '1 year';
  delete from public.event_registrations r
   using public.events e
   where r.event_id = e.id and e.starts_at < now() - interval '1 year';
  -- Az üzemeltetési napló 30 napig.
  delete from public.ops_http_failures where created_at < now() - interval '30 days';
  delete from public.gdpr_requests where created_at < now() - interval '5 years';
end;
$$;

-- -----------------------------------------------------------------------------
-- 3. Lejárt helytartások lezárása
-- -----------------------------------------------------------------------------
create or replace function public.expire_registration_holds()
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer;
begin
  update public.event_registrations
     set status = 'cancelled', cancelled_at = now(), hold_expires_at = null
   where status = 'pending_payment' and hold_expires_at < now() - interval '15 minutes';
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;
revoke execute on function public.expire_registration_holds() from public, anon, authenticated;

-- -----------------------------------------------------------------------------
-- 4. Admin-értesítések e-mailben
-- -----------------------------------------------------------------------------
alter table public.admin_notifications add column if not exists emailed_at timestamptz;
alter table public.admin_notifications drop constraint admin_notifications_kind_check;
alter table public.admin_notifications add constraint admin_notifications_kind_check check (kind in (
  'chargeback', 'revenue_warning', 'payment_failed', 'progression_request', 'overbooking', 'other',
  'application', 'consultation_booked', 'weekly_report', 'business_inquiry',
  'program_paid', 'program_payment_failed', 'refund'));
-- A meglévő (régi) értesítések már nem mennek ki levélben.
update public.admin_notifications set emailed_at = now() where emailed_at is null;

-- -----------------------------------------------------------------------------
-- 5. Üzemeltetési napló: a pg_net hívások hibái (a net._http_response csak néhány óráig őrzi őket)
-- -----------------------------------------------------------------------------
create table if not exists public.ops_http_failures (
  response_id bigint primary key,
  status_code integer,
  error       text,
  created_at  timestamptz not null
);
alter table public.ops_http_failures enable row level security;
alter table public.ops_http_failures force row level security;
create policy ops_http_failures_admin on public.ops_http_failures for select to authenticated using (public.is_admin());

create or replace function public.capture_http_failures()
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer;
begin
  insert into public.ops_http_failures (response_id, status_code, error, created_at)
  select r.id, r.status_code,
         left(coalesce(r.error_msg, r.content, ''), 300),
         r.created
    from net._http_response r
   where (r.status_code is null or r.status_code >= 400 or r.timed_out)
     and r.created > now() - interval '1 day'
  on conflict (response_id) do nothing;
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;
revoke execute on function public.capture_http_failures() from public, anon, authenticated;

-- A napi rendszerjelentés adatai (a /api/cron/bevezeto küldi el Bálintnak, ha van mit jelenteni).
create or replace function public.ops_daily_report()
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v jsonb;
begin
  perform public._require_service_role();
  perform public.capture_http_failures();
  select jsonb_build_object(
    'unissued_invoices', (select count(*) from public.invoices where provider_invoice_number is null),
    'oldest_unissued', (select min(created_at) from public.invoices where provider_invoice_number is null),
    'http_failures_24h', (select count(*) from public.ops_http_failures where created_at > now() - interval '1 day'),
    'http_failure_samples', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
        select created_at, status_code, error from public.ops_http_failures
         where created_at > now() - interval '1 day' order by created_at desc limit 5) x),
    'cron_failures_24h', (select count(*) from cron.job_run_details
                           where status <> 'succeeded' and start_time > now() - interval '1 day'),
    'cron_failure_samples', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
        select j.jobname, d.start_time, left(d.return_message, 200) as message
          from cron.job_run_details d join cron.job j using (jobid)
         where d.status <> 'succeeded' and d.start_time > now() - interval '1 day'
         order by d.start_time desc limit 5) x),
    'stripe_errors', (select count(*) from public.stripe_events
                       where error is not null and processed_at is null and received_at > now() - interval '7 days'),
    'email_failed_24h', (select count(*) from public.email_log where failed and sent_at > now() - interval '1 day'),
    'intro_stalled', (select count(*) from public.intro_subscribers
                       where send_failures > 0 and unsubscribed_at is null),
    'sequence_stalled', (select count(*) from public.sequence_enrollments where status = 'active' and failures > 0),
    'notifications', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'kind', kind, 'payload', payload,
                        'created_at', created_at) order by created_at), '[]'::jsonb)
                        from public.admin_notifications where emailed_at is null)
  ) into v;
  return v;
end;
$$;
revoke execute on function public.ops_daily_report() from public, anon, authenticated;
grant execute on function public.ops_daily_report() to service_role;

create or replace function public.mark_notifications_emailed(p_ids uuid[])
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.admin_notifications set emailed_at = now() where id = any (p_ids) and emailed_at is null;
end;
$$;
revoke execute on function public.mark_notifications_emailed(uuid[]) from public, anon, authenticated;
grant execute on function public.mark_notifications_emailed(uuid[]) to service_role;

-- -----------------------------------------------------------------------------
-- 6. GDPR: érintetti törlés (17. cikk) és adatkikérés (15. cikk)
-- -----------------------------------------------------------------------------
create table if not exists public.gdpr_requests (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null check (kind in ('torles', 'kikeres')),
  -- A kérelmező e-mail-címét nem tároljuk, csak a kivonatát (így igazolható, hogy a kérelmet teljesítettük).
  email_sha256 text not null,
  done_by      uuid references public.profiles (id) on delete set null,
  summary      jsonb not null default '{}'::jsonb,
  created_at   timestamptz not null default now()
);
alter table public.gdpr_requests enable row level security;
alter table public.gdpr_requests force row level security;
create policy gdpr_requests_admin on public.gdpr_requests for select to authenticated using (public.is_admin());

-- Minden adat egy e-mail-címről, JSON-ban (adatkikérés). Csak admin.
create or replace function public.admin_export_person(p_email text)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v jsonb;
  v_subs uuid[];
begin
  if not public.is_admin() then
    raise exception 'Csak admin.' using errcode = '42501';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Érvénytelen e-mail-cím.' using errcode = 'P0001';
  end if;
  select coalesce(array_agg(id), '{}') into v_subs from public.intro_subscribers where lower(email) = v_email;
  select jsonb_build_object(
    'email', v_email,
    'keszult', now(),
    'feliratkozas', (select coalesce(jsonb_agg(to_jsonb(s) - 'unsubscribe_token' - 'confirm_token'), '[]'::jsonb)
                       from public.intro_subscribers s where s.id = any (v_subs)),
    'cimkek', (select coalesce(jsonb_agg(jsonb_build_object('tag', t.tag, 'elso', t.first_at, 'utolso', t.last_at, 'alkalom', t.hits)), '[]'::jsonb)
                 from public.subscriber_tags t where t.subscriber_id = any (v_subs)),
    'sorozatok', (select coalesce(jsonb_agg(jsonb_build_object('sequence', e.sequence, 'step', e.step, 'status', e.status,
                    'created_at', e.created_at)), '[]'::jsonb)
                    from public.sequence_enrollments e where e.subscriber_id = any (v_subs)),
    'meditacios_est_ertesito', (select coalesce(jsonb_agg(to_jsonb(w) - 'unsubscribe_token' - 'confirm_token'), '[]'::jsonb)
                                  from public.open_evening_waitlist w where lower(w.email) = v_email),
    'jelentkezesek', (select coalesce(jsonb_agg(jsonb_build_object(
                        'esemeny', ev.title, 'kezdes', ev.starts_at, 'allapot', r.status, 'nev', r.guest_name,
                        'keresztnev', r.guest_first_name, 'telefon', r.phone, 'kisero', r.companion_name, 'helyek', r.seats,
                        'egeszsegi_megjegyzes', r.safety_note, 'jelentkezett', r.created_at)), '[]'::jsonb)
                        from public.event_registrations r join public.events ev on ev.id = r.event_id
                       where lower(r.guest_email) = v_email),
    'visszajelzesek', (select coalesce(jsonb_agg(to_jsonb(f) - 'registration_id'), '[]'::jsonb)
                         from public.event_feedback f join public.event_registrations r on r.id = f.registration_id
                        where lower(r.guest_email) = v_email),
    'eletmod_terkep', (select coalesce(jsonb_agg(to_jsonb(c)), '[]'::jsonb) from public.compass_requests c
                        where lower(c.email) = v_email),
    'aszanaterv', (select coalesce(jsonb_agg(to_jsonb(a)), '[]'::jsonb) from public.asana_plan_requests a
                    where lower(a.email) = v_email),
    'fizetesi_nyilatkozatok', (select coalesce(jsonb_agg(to_jsonb(p)), '[]'::jsonb) from public.purchase_consents p
                                where lower(p.email) = v_email),
    'levelnaplo', (select coalesce(jsonb_agg(jsonb_build_object('targy', l.subject, 'tipus', l.category,
                     'kuldve', l.sent_at, 'kezbesitve', l.delivered_at) order by l.sent_at), '[]'::jsonb)
                     from public.email_log l where lower(l.to_email) = v_email),
    'profil', (select to_jsonb(p) - 'email_token' from public.profiles p where lower(p.email) = v_email)
  ) into v;
  insert into public.gdpr_requests (kind, email_sha256, done_by, summary)
  values ('kikeres', encode(extensions.digest(v_email, 'sha256'), 'hex'), auth.uid(), '{}'::jsonb);
  return v;
end;
$$;
revoke execute on function public.admin_export_person(text) from public, anon;
grant execute on function public.admin_export_person(text) to authenticated;

-- Törlés: minden marketing- és jelentkezési adat törlődik vagy álnevesül. Megmarad (jogi kötelezettség): a számlatétel
-- (név és e-mail-cím nélkül), és a levélnapló álnevesítve. Admin fiók nem törölhető így.
create or replace function public.admin_forget_person(p_email text)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_hash text;
  v_anon text;
  v_subs uuid[];
  v_regs uuid[];
  v_n integer;
  v_sum jsonb := '{}'::jsonb;
  v_profile public.profiles;
begin
  if not public.is_admin() then
    raise exception 'Csak admin.' using errcode = '42501';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Érvénytelen e-mail-cím.' using errcode = 'P0001';
  end if;
  select * into v_profile from public.profiles where lower(email) = v_email;
  if found and v_profile.role in ('admin', 'superadmin') then
    raise exception 'Admin fiók így nem törölhető.' using errcode = 'P0001';
  end if;
  v_hash := encode(extensions.digest(v_email, 'sha256'), 'hex');
  v_anon := 'torolt-' || left(v_hash, 16) || '@torolt.invalid';

  -- Feliratkozás és minden hozzá tartozó adat
  select coalesce(array_agg(id), '{}') into v_subs from public.intro_subscribers where lower(email) = v_email;
  delete from public.intro_sends where subscriber_id = any (v_subs);
  delete from public.sequence_sends where subscriber_id = any (v_subs);
  delete from public.intro_subscribers where id = any (v_subs);
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('feliratkozas', v_n);

  delete from public.open_evening_waitlist where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('est_ertesito', v_n);
  delete from public.compass_requests where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('eletmod_terkep', v_n);
  delete from public.asana_plan_requests where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('aszanaterv', v_n);
  delete from public.applications where lower(email) = v_email;
  delete from public.business_inquiries where lower(email) = v_email;
  delete from public.trial_usage where email_normalized = v_email;

  -- Jelentkezések: álnevesítés (a helyszámítás és a számla összerendelése megmarad), a visszajelzés szövege törlődik.
  select coalesce(array_agg(id), '{}') into v_regs from public.event_registrations where lower(guest_email) = v_email;
  delete from public.event_feedback where registration_id = any (v_regs);
  delete from public.event_invitations where registration_id = any (v_regs) or lower(guest_email) = v_email;
  update public.event_registrations
     set guest_email = v_anon, guest_name = 'Törölt résztvevő', guest_first_name = null, phone = null,
         safety_note = null, health_consent_at = null, companion_name = null
   where id = any (v_regs);
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('jelentkezes', v_n);

  -- Fizetési nyilatkozat: a kötelezettség igazolásához az időpont és a termék marad, a személyes adat nem.
  update public.purchase_consents set email = v_anon, ip_address = null, user_agent = null where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('nyilatkozat', v_n);

  -- Levélnapló: álnevesítés (a statisztika megmarad).
  update public.email_log set to_email = v_anon where lower(to_email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('levelnaplo', v_n);

  -- A Stripe-események tartalma, amelyben a cím szerepel.
  update public.stripe_events set payload = null where payload is not null and lower(payload::text) like '%' || v_email || '%';
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('stripe_esemeny', v_n);

  -- Régi tagi fiók (nem admin): a profil és a hozzá kapcsolt adatok törlődnek, a számlatétel név nélkül marad.
  if v_profile.id is not null then
    delete from auth.users where id = v_profile.id;
    v_sum := v_sum || jsonb_build_object('fiok', 1);
  end if;

  insert into public.gdpr_requests (kind, email_sha256, done_by, summary) values ('torles', v_hash, auth.uid(), v_sum);
  return v_sum;
end;
$$;
revoke execute on function public.admin_forget_person(text) from public, anon;
grant execute on function public.admin_forget_person(text) to authenticated;

-- -----------------------------------------------------------------------------
-- 7. Indexek és hozzájárulás-típus
-- -----------------------------------------------------------------------------
create index if not exists sequence_sends_enrollment_idx on public.sequence_sends (enrollment_id);
create index if not exists sequence_sends_subscriber_idx on public.sequence_sends (subscriber_id);
create index if not exists followup_sends_subscriber_idx on public.followup_sends (subscriber_id);

alter table public.purchase_consents drop constraint purchase_consents_consent_kind_check;
alter table public.purchase_consents add constraint purchase_consents_consent_kind_check
  check (consent_kind in ('immediate_performance_withdrawal_waiver', 'program_early_start',
                          'date_bound_event_no_withdrawal', 'training_satisfaction_guarantee'));

-- -----------------------------------------------------------------------------
-- Ütemezés (pg_cron)
-- -----------------------------------------------------------------------------
select cron.schedule('purge-audit-retention', '13 4 * * *', $$select public.purge_audit_retention()$$);
select cron.schedule('expire-registration-holds', '*/15 * * * *', $$select public.expire_registration_holds()$$);
select cron.schedule('capture-http-failures', '*/30 * * * *', $$select public.capture_http_failures()$$);

-- -----------------------------------------------------------------------------
-- 8. Admin kétlépcsős belépés (rendszeraudit SEC-1)
--    Ha az adminnak van ellenőrzött hitelesítő alkalmazása (TOTP), az admin jog csak kétlépcsős (aal2) munkamenetben
--    él, az adatbázisban is (RLS): egy ellopott, csak e-mail-linkkel szerzett munkamenet így nem ér el adatot.
--    Amíg nincs beállított tényező, minden a korábbiak szerint működik (nem lehet kizárni magunkat).
-- -----------------------------------------------------------------------------
create or replace function public._admin_mfa_ok()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select coalesce((select auth.jwt()) ->> 'aal', 'aal1') = 'aal2'
      or not exists (select 1 from auth.mfa_factors f where f.user_id = (select auth.uid()) and f.status = 'verified')
$$;
revoke execute on function public._admin_mfa_ok() from public, anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role in ('admin', 'superadmin')
  ) and public._admin_mfa_ok()
$$;

create or replace function public.is_superadmin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'superadmin'
  ) and public._admin_mfa_ok()
$$;
