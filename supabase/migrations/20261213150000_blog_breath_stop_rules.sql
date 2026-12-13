-- Szakmai lektori audit, 2. kör (2026. december 13.): a légzéses blogcikk megállási szabálya
-- a tetánia előjeleivel és a mellkasi panasszal bővül, a technikák száma frissül.
update public.blog_posts
set body = replace(
      replace(
        body,
        '- **Szédülés esetén állj meg.** A túl mély légzés hiperventillációhoz vezethet. Térj vissza a természetes légzéshez.',
        '- **Állj meg, ha jelez a tested.** A túl mély vagy túl gyors légzés hiperventillációhoz vezethet. Szédülésnél, látászavarnál, a kéz vagy a száj körüli zsibbadásnál, izomgörcsnél, mellkasi szorításnál vagy légszomjnál azonnal hagyd abba, és térj vissza a nyugodt, természetes orrlégzéshez. Ha a panasz néhány perc alatt nem múlik el, vagy mellkasi fájdalom jelentkezik, kérj orvosi segítséget.'
      ),
      '(84 technika)',
      '(95 technika)'
    )
where slug = 'legzogyakorlatok-stressz-szorongas-ellen';
