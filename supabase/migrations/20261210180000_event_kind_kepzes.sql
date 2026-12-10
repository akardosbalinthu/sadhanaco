-- =============================================================================
-- Egynapos képzés eseménytípus (2026. december 10.)
-- Külön migrációban, mert az új enum-értéket ugyanabban a tranzakcióban még nem lehet használni.
-- =============================================================================
alter type public.event_kind add value if not exists 'kepzes';
