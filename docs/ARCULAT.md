# Arculati alap

> 2026. november 25-től érvényes, az egyéni program koncepciójához igazítva (`docs/KONCEPCIO.md`). A korábbi, a Társaságra épülő arculati alapot felváltja.

## 00. Sādhana Társaság (2026. november 29. – minden korábbi pontot felülír, ahol ütközik)

A fő termék a **Sādhana Társaság**: havidíjas online közösség a **Skoolon**. Az egyéni (1:1) Acélidegek Mentorprogram megszűnt; a weboldalról lekerült az Egy Kedves Üzenet és a Cégeknek oldal, a Nyílt Est marad.

- **Felépítés:** három szakasz – **Jelenlét → Tudatosság → Szabadság**. Mindegyikhez egy **tréning** (videómodul: a tudás) és egy **integrációs program** (8+1 hét: napi gyakorlás, heti beszámoló, a 9. hét a lezárás). Sorrend: Tréning 1 → IP 1 → Tréning 2 → IP 2 → Tréning 3 → IP 3. **Belépéskor csak az 1. szakasz (Jelenlét) nyitott**; a 2. és a 3. szakasz **egyszeri díjjal** (külön vásárlás a Skoolon) vagy **automatikusan, egy meghatározott Skool-szint elérésével** nyílik meg (2026. november 29.). A szakmai törzsanyag: `docs/tananyag.md`.
- **Folyamatos elemek:** heti 1 élő közös meditáció (a heti jógaórák a weboldalon nem szerepelnek, Bálint kérése, 2026. december 8.); lótuszülés mesterkurzus (2026. december 8.; közben írásos bejelentkezések a közösségben); havi kérdezz-felelek (felvétellel); közösségi tapasztalatcsere („tapasztalat, nem tanácsadás”).
- **A VIP szint 2026. december 10-én megszűnt (Bálint döntése): két szint maradt, Standard és Premium. Az alábbi VIP-sor csak történeti.**
- **Tagsági szintek** (2026. december 4.; a helyes megnevezés **Standard / Premium / VIP**, Bálint döntése, 2026. december 7.; a Skoolon dollárban, a weboldalon tájékoztató forintár „kb.”-bal; az éves díj 10 havi díj; a 7 napos próbaidő 2026. december 12-én megszűnt, 2026. december 15-én visszakapcsolva, mindkét szintre érvényes). A pontos lista: `src/lib/community.ts` (`MEMBERSHIPS`).
  - **Standard**, 27 USD/hó (évente 270 USD): a Jelenlét modul azonnal, a további modulok aktivitással; lótuszülés mesterkurzus; heti 1 élő meditáció, havi kérdezz-felelek; átmozgató ászana-videótár; recepttár; havi közös túra, negyedéves társasági találkozó Budapesten.
  - **Premium**, 67 USD/hó (évente 670 USD): minden, ami a Standardban + havi egy konzultációs nap (25 perces egyéni konzultáció) + élő részvétel és kérdezés a havi kérdezz-felelek alkalmon + havi online műhelyfoglalkozás (a saját ritmusú modulnyitás 2026. december 12-én megszűnt: mindkét szinten aktivitással nyílnak a modulok).
  - **VIP**, 297 USD/hó (évente 2 970 USD): minden, ami a Premiumban + kéthetente 55 perces egyéni online alkalom + 90 perces első alkalom (célok, gyakorlási terv) + közvetlen üzenetváltás hétköznap, 24 órán belüli válasszal + negyedévente 90 perces áttekintés.
  - **Feloldás:** a 2. és a 3. szakasz Standardban a közösségi aktivitással (Skool-szint: Tudatosság a 4., Szabadság az 5. szintnél) díj nélkül nyílik; a fizetős gyorsítás 2026. december 4-én megszűnt.
  - A korábbi „Társasági tagság” és „Belső Kör” elnevezés nem használható a nyilvános felületen (az ÁSZF átmeneti rendelkezése kivétel).
- **Az ár nyilvános.** 7 napos próbaidővel lehet csatlakozni (2026. december 15-től újra); havonta vagy évente megújul, bármikor lemondható. A díjfizetést és a számlázást a Skool intézi (Bálint döntése, 2026. november 29.).
- **Fő cím marad:** „Vedd újra a kezedbe az életed irányítását. Az út az idegrendszered fejlesztésén át vezet.” Jelmondat: Jelenlét – Tudatosság – Szabadság. A „szádhana” jelentése: rendszeres, elkötelezett gyakorlás.
- **Csatlakozás:** a „Csatlakozom” gomb a Skool-közösségre visz (`NEXT_PUBLIC_SKOOL_URL`); amíg nincs beállítva, értesítéskérő e-mail. Konfiguráció: `src/lib/community.ts`.
- **Lábléc:** „A Sādhana Társaság életmód- és stresszkezelési közösség, nem orvosi vagy pszichológiai kezelés, és nem helyettesíti azt.”
- **Menü:** a fejlécben a Társaság menüpontja egyszerűen „Skool”.
- **ÁSZF és Adatkezelés:** a Társaságra átírva (2026. november 29., jóváhagyva). Teendő: a Skool csatlakozási kérdései közé felvenni az azonnali teljesítés kérését és az elállási jog elvesztésének tudomásulvételét.

## 0. Acélidegek Mentorprogram (2026. november 28. – megszűnt 2026. november 29-én)

A weboldal egyetlen célja a konzultációfoglalás az **Acélidegek Mentorprogramra**. Az oldal csak az eredményeket és az előnyöket adja el.

- **Fő ígéret (szó szerint):** „Vedd újra a kezedbe az életed irányítását. Az út az idegrendszered fejlesztésén át vezet.” 16 hét alatt eléred, hogy: bármilyen helyzetben néhány perc alatt megnyugtasd magad; kipihentebben ébredj, mint valaha; nyugodt fejjel dönts akkor is, amikor nagy a nyomás; fókuszáltabban és eredményesebben dolgozz.
- **Az „acélideg”** nem érzéketlenség, hanem nyugalom nyomás alatt.
- **Célcsoport:** 30–45 éves szakértők, senior munkatársak, vezetők (prezentáció, tárgyalás, nehéz beszélgetés, pörgő fej este, hajnali felébredés, szétszórt munkanap).
- **Az oldalon nem jelenhet meg:** ár, előleg, részletfizetés, kedvezmény; a program felépítése (hetek, szakaszok, alkalmak száma és hossza); gyakorlatnevek; bónuszok, garanciák; heti beszámoló, mérőeszközök, kérdőívek; létszám és kezdési időpontok. Helyette: „a konzultáción személyesen átbeszéljük”. (Az 5. pont „semmit nem rejtünk el” mondata ezzel módosul: a részletek a konzultáción hangzanak el.)
- **Árhorgony (2026. november 28., Bálint kérésére):** a „Mennyibe kerül?” kérdésnél szerepelhet, hogy az igényektől függően néhány százezer forinttól akár néhány millió forintig terjedhet. Pontos ár továbbra sem jelenik meg.
- **Megjelenhet:** személyes, egyéni, online mentorálás, 16 hét; idegtudomány és életmód-orvostan, kiegészítve a jóga gyakorlati bölcsességével; mérhető fejlődés (HRV); „egyszerre csak kevés emberrel dolgozom” (szám nélkül).
- **Konzultáció:** ingyenes, 55 perces, online (az időpontok alapból 55 percesek, 028-as migráció). A „Foglalj konzultációt” gomb a kérdőívre visz (`/jelentkezes`, 4. változat, 2026. november 28.): 14 kérdés (megnyugvás, alvás, kikapcsolás, reakciók, figyelem, döntés nyomás alatt + szándék és kezdés), „Mi az, amin a legjobban szeretnél változtatni?”, név, e-mail, telefon. Az eredmény az **Idegrendszer-térkép** egy első lépéssel; aki most kezdene (14. kérdés 8–10), időpontot választ, a többieket a Nyílt Estre hívjuk. A `/konzultacio` a kérdőívre irányít.
- **Nem központi üzenet:** a magány és a „kapcsolódás”; A Társaság nem szerepel.
- **Lábléc:** „A program életmód- és stresszkezelési mentorálás, nem orvosi vagy pszichológiai kezelés, és nem helyettesíti azt.”
- **Visszajelzés-szakasz:** kitalált vélemény nem lehet. 2026. december 9-től a Nyílt Est valódi, névtelen visszajelzései látszanak (főoldal, Nyílt Estek oldal): rövid blokk: csak az összesített átlagpontszám zölddel és szó szerinti idézetek, adatok: `src/lib/testimonials.ts`.
- A Nyílt Estek, az Egy Kedves Üzenet és a Cégeknek oldal megmarad, a kezdőlap csak a záró részben említi a Nyílt Estet.

## 1. A fő üzenet (2026. november 25.; a 0. pont felülírja)

**Egy teljes, személyre szabott út:** meditáció, légzés, test, életmód és kapcsolatok egyetlen programban. Az alapja Bálint egyedi módszertana, amely a jóga nyolc ágát az életmód-orvostan hat pillérével vegyíti, személyes vezetéssel, a résztvevő saját életére szabva.

**Leíró mondat (alcím, meta description):** Több ezer éves jógikus légző- és meditációs gyakorlatok, modern életmód-orvostani keretrendszerben – rád szabva.

**Fő cím (headline, jóváhagyva 2026. november 25.):** Találd meg a nyugalmad – és tartsd is meg a hétköznapokban.

**Üzleti cél:** minél több ügyfél, a saját erkölcsi szabályaink betartásával (5. pont).

## 2. A módszertan

A program ereje a két rendszer **vegyítésében** van. A jóga nyolc ága a belső munka teljes ívét adja: értékek, test, légzés, figyelem, meditáció. Az életmód-orvostan hat pillére a hétköznapi élet alapjait adja. Együtt az egész embert fogják át, nem egy tünetet.

| A jóga ága | Az életmód-orvostan pillére |
|---|---|
| Bánásmód másokkal (jama) | Társas kapcsolódás |
| Bánásmód önmagunkkal: önfegyelem, mértékletesség, önápolás (nijama) | Táplálkozás; kockázatos szerek kerülése |
| Test és tartás (ászana) | Mozgás |
| Légzés (pránájáma) | Stresszkezelés |
| Az érzékek befelé fordítása, ingercsökkentés (pratjáhára) | Alvás |
| Összpontosítás, meditáció, elmélyült jelenlét (dháraná, dhjána, szamádhi) | Stresszkezelés, figyelem |

- Az ágak neve **magyarul és szanszkritul is** szerepel: elöl a magyar, utána zárójelben a szanszkrit.
- **A program négy rétege egyenrangú:** meditáció, idegrendszer-szabályozás, életmódváltás, értékek és kapcsolatok. Egyiket sem emeljük a többi fölé. Ne csak „idegrendszer-szabályozásról” beszéljünk.
- **Konkrét gyakorlatnevet** a nyilvános felületen továbbra sem említünk. Az ágak és a pillérek nevei nem gyakorlatnevek.

## 3. Az ígéret

16 hét alatt felépíted a saját gyakorlásodat és életmódodat, a meditációtól az alvásig, és beépíted a hétköznapjaidba. Közben végig személyesen kísérlek.

- 16 héten át hetente egy 60 perces egyéni online alkalom: 1–8. hét Jelenlét, 9–16. hét Tudatosság.
- A tananyag, a gyakorlási terv és a napló a program után is elérhető marad (2026. november 28.).

Gyógyulási vagy terápiás ígéretet nem teszünk.

## 4. Hangnem

- **Nyugodt, szakszerű, személyes és egyenes.** Konkrét: kinek szól, mit kap, hogyan zajlik, mennyi időt kér. Közben átfogó, holisztikus képet fest.
- **Nyelv:** pontos, hibátlan magyar, tükörfordítások nélkül.
- **Tudományos keret:** életmód-orvostan és idegtudomány. A jógikus hagyományt eredeti formájában tisztelettel mutatjuk be, de ezoterikus szóhasználat nélkül.
- **Megszólítás:** Bálint egyes szám első személyben beszél („kísérlek”, „várlak”). A jogi szövegek többes számban maradnak.
- **Bemutatkozás:** soha nem „Kardos Bálint vagyok”, hanem „A nevem Kardos Bálint” vagy „Kardos Bálintnak hívnak”.

## 5. Erkölcsi korlátok (nem alku tárgya)

- Nincs kitalált vélemény vagy ajánlás.
- Nincs hamis sürgetés vagy mesterséges szűkösség.
- Nincs gyógyulási vagy terápiás ígéret: „meggyógyítja”, „kezeli a szorongást” és hasonlók.
- Nincs ezoterikus nyelv: „energia”, „rezgés”, „spirituális ébredés”, „transzcendens”.
- Nincs új, nem ellenőrzött tudományos állítás, szám vagy idézet.
- Az ár nem nyilvános, de semmit nem rejtünk el, ami a döntéshez kell (időtartam, alkalmak száma, menete).
- **A szűrés őszinte:** aki most nem kezdene, azt nem győzködjük, hanem kedvesen a Nyílt Estre hívjuk.
- Nem promotáljuk a kávéfogyasztást.

## 6. Szóhasználat

- **Kerülendő:**
  - harci szókincs („harc”, „legyőzni”);
  - a közönség címkézése („Szorongó vagy?”);
  - „hustle” és teljesítménykényszer;
  - tükörfordítások: „földelés”, „1-on-1”, „&”, „Q&A”.
- **Helyette:** „egyéni”, „személyes”, „kérdezz-felelek”.
- **Előnyben részesített szavak:** jelenlét, figyelem, gyakorlás, életmód, egyensúly, személyre szabott, kísérés, hétköznapok, kapcsolódás.

## 7. Vizuális nyelv

- **Paletta:** meleg törtfehér, erdőzöld (`#1C2520`), antik arany (`#C5A059`).
- **Stílus:** letisztultabb, rendezettebb, kevesebb meseszerű díszítéssel.
- **Mozgás:** lassú, csak színátmenetes.
- **Illusztrációk:** a saját vonalas illusztrációk maradnak (`src/components/illustrations.tsx`).

## 8. Szolgáltatások

**Az egyéni program** – JAVASLAT, jóváhagyásra vár:
16 hetes egyéni program, amelyben a jóga nyolc ágát az életmód-orvostan hat pillérével ötvözöm, a te életedre szabva. 16 héten át hetente találkozunk online, és lépésről lépésre felépítjük a gyakorlásodat: a meditációt, a légzést, a mozgást, az alvást és az étkezést – úgy, hogy a hétköznapjaid részévé váljon. A tananyag és a napló a program után is a tiéd marad. A programba ismerkedő konzultáció után lehet bekerülni.

**Nyílt Meditációs Estek** (szó szerint):
Havonta egy este Budapesten, legfeljebb 15 emberrel. Közös gyakorlás és személyes jelenlét, telefon és képernyő nélkül.
- 2027. januártól (döntés: 2026. december 7.) a részvétel fizetős: egyszeri 3 470 Ft / fő, a jelentkezéskor Stripe-on fizetve; egy fizetéssel legfeljebb két jegy; nincs visszatérítés, de a jegy átadható; ha Bálint mondja le az estet, a teljes díj visszajár. A 2026. november 27-i „adomány alapú” szabály ezzel megszűnt.

**Egy Kedves Üzenet** (szó szerint):
Írj kedves üzenetet valakinek, és én meglepetés-telefonhívásban adom át. Egy hívás, amely emlékeztet: valaki gondol rád.

## 9. Bemutatkozás

**Változatlan, szó szerint:**
A nevem Kardos Bálint. Jógaoktató és holisztikus életmód-tanácsadó vagyok. Fő témám az idegrendszer fejlesztése légzésszabályozással és meditációval. (Titulus 2026. november 29-től.) (A „Babócsán, egy somogyi faluban nőttem fel.” mondat 2026. november 27-től nem része a bemutatkozásnak; a szülőfalu a Rólam oldal történetében szerepel.)

**A második bekezdésre javaslat, jóváhagyásra vár:**
A jóga ősi gyakorlatait az életmód-orvostan keretrendszerével ötvözöm, hogy a meditáció ne csak a párnán, hanem a hétköznapokban is működjön: abban, ahogyan alszol, eszel, mozogsz, és ahogyan a többiekhez fordulsz.

## 10. A kapcsolódásról (a Rólam oldalra)

A WHO-adat **csak itt, egyszer** szerepel, forrással. A korábbi szöveg marad, egyetlen szükséges módosítással: „Ezt gyakoroljuk nap mint nap a Társaságban” helyett „Ezt gyakoroljuk nap mint nap a programban”. Ez a módosítás is jóváhagyásra vár.

### Források
- WHO Commission on Social Connection (2025): From loneliness to social connection: charting a path to healthier societies
- American College of Lifestyle Medicine – az életmód-orvostan hat pillére
- Holt-Lunstad, J., Smith, T. B., Layton, J. B. (2010): Social Relationships and Mortality Risk: A Meta-analytic Review. PLoS Medicine
- U.S. Surgeon General (2023): Our Epidemic of Loneliness and Isolation
