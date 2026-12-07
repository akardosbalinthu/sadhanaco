-- =============================================================================
-- 031 — Nyílt Est: keresztnév a visszaigazoló levél megszólításához (2026. december 7.)
--   A weboldal űrlapja külön kéri a vezeték- és a keresztnevet; a guest_name továbbra is a
--   teljes név (ez megy a Google-űrlapba), a keresztnév a „Szia Keresztnév!” megszólításhoz kell.
--   Az esemény után 30 nappal a többi jelentkezési adattal együtt nem törlődik: a név a
--   jelentkezés része, ugyanúgy, mint a guest_name.
-- =============================================================================
alter table public.event_registrations
  add column guest_first_name text check (guest_first_name is null or char_length(btrim(guest_first_name)) between 1 and 60);
