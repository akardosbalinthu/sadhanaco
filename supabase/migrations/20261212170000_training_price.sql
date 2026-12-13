-- Az egynapos tréning új ára (2026. december 12., Bálint döntése): 21 270 Ft / fő (korábban 29 960 Ft).
-- A díjtétel és a még el nem kezdődött tréningek ára; az árváltáskor egyetlen fizetett jelentkezés sem volt.
update public.price_catalog set amount_huf = 21270, updated_at = now() where code = 'kepzes';
update public.events
   set price_external_huf = 21270, price_tarsasagi_huf = 21270, price_belso_kor_huf = 21270
 where kind = 'kepzes' and not donation_based and starts_at > now() and price_external_huf = 29960;
-- Az ÁSZF a tréning árát is tartalmazza, ezért új változat.
update public.app_settings set terms_version = '2026-12-12';
