# Resend e-mail kurzus audit: A Jelenlét Alapjai

**Dátum:** 2026. december 14.
**Mód:** csak olvasás. Egyetlen forrásfájl sem változott; ez az egyetlen létrehozott fájl.
**Bizottság:** idegrendszer-specialista orvos, életmódorvos, légzés- és meditációs mester, jógaoktató, valamint full-stack és e-mail-marketing mérnök.

## Javítások állapota (2026. december 14.)

Minden 🟠 és 🟡 tétel javítva, egy kivétellel (5.8, indoklással). Élesítve 2026. december 14-én, Bálint jóváhagyásával: előbb a migráció (a 21 aktív feliratkozó következő levele 4:30 helyett 6:00-kor megy), utána a Vercel production.

| Tétel | Állapot | Megoldás |
|---|---|---|
| 1.1 Hanyatt fekvés várandósság alatt | ✅ | 8. levél: a második félidőtől oldalt fekve vagy félig ülve; a biztonsági lábléc is említi a várandósságot |
| 1.2 Érzelmi elárasztás, külső horgony | ✅ | A szabály minden levél biztonsági láblécében; a 13. levélben külső kapaszkodó (a talp érintkezése a földdel, a hangok, nyitott szemmel gyakorlás) |
| 1.3 Biztonsági keret az üdvözlő levélben | ✅ | „Mielőtt elkezded” rész az 1. levélben, és a lábléc minden levélben, krízisvonallal (116-123, 112) |
| 1.4 Nyaki megállási jel | ✅ | 4. levél: ha a karba zsibbadás vagy fájdalom sugárzik, megállás |
| 1.5 Zárt csavarás várandósság alatt | ✅ | 5. levél: nyitott irányú csavarás, a kéz a szék háttámláján, a has szabad marad |
| 2.1 Szinusaritmia és vagus | ✅ | 10. levél: mértéktartó megfogalmazás |
| 2.2 Nitrogén-monoxid | ✅ | 9. levél: az orrmelléküregek termelik, a jól szellőző részek ereit tágítja |
| 2.3 Az alapértelmezett hálózat | ✅ | 13. levél: „aktívabb”, megszemélyesítés nélkül |
| 2.4 „hasba” | ✅ | 11. levél: „úgy, hogy belégzéskor a hasad mozduljon” |
| 2.5 Ígéret a tárgysorban | ✅ | „Hogyan segít megnyugodni a hosszabb kilégzés?” |
| 3.1 Három ajánlat minden levél alján | ✅ | Az állandó ajánlósor megszűnt. Utóirat csak a 7. levélben (Meditációs Est) és a 11. levélben (Tréning). A javasolt 15. levélbeli utóirat elmaradt: a 15. lecke a saját napi gyakorlást rakja össze, és másnap jön a részletes továbblépő levél, így ott az ajánlat ismétlés lenne. A landing GYIK pontosítva |
| 3.2 Bűntudat-mentesítés | ✅ | 3. levél: „Ha egy nap kimarad, nem kell pótolnod…” |
| 3.3 Előreutalás | ✅ | Minden lecke jelzi a következő napot |
| 3.4 Időigény | ✅ | Landing: „1 és 8 perc között”, a végén kb. 15 perces saját gyakorlás; „Naponta 1 és 15 perc között, fokozatosan növelve” |
| 3.5 Termékreferencia az 1. leckében | ✅ | Az Upāya-hivatkozás kikerült (2. és 8. levél) |
| 3.6 A záró levél döntési terhe | ✅ | A Skool-lista egy bekezdésbe tömörítve, „4 × 60 perc” |
| 3.7 Tárgysor | ✅ | „(X. nap a 14-ből)” |
| 3.8 4:30-as kiküldés | ✅ | 6:00 helyi idő; a már ütemezett 4:30-as időpontokat a migráció 6:00-ra tolja |
| 4.4 Nyelvhelyességi tábla | ✅ | Minden sor átvezetve |
| 5.1 Megerősítés GET-re | ✅ | A link csak az oldalt nyitja meg; megerősítés gombbal (Server Action), utána az 1. levél azonnal megy |
| 5.2 Spamjelentés, visszapattanás | ✅ | `email.complained`, `email.suppressed` és végleges visszapattanás: leiratkozás, a sorozat leáll (bevezető és utólevél is) |
| 5.3 Követés, tájékoztató, régió | ✅ | A követés kikapcsolva marad (adatvédelem, megbízhatatlan megnyitási jel); a tájékoztató ezt írja, az admin „nincs mérve” feliratot mutat; régió: USA-székhely, tokiói küldés, megfelelőségi határozat |
| 5.4 Idempotencia, újrapróbálás | ✅ | Idempotenciakulcs csomagonként, `permissive` kötegelés (csak a hibás levél ismétlődik), 15/30/60/120 perces visszalépés, az 5. hiba után leállás |
| 5.5 HTML-szerkezet | ✅ | Táblázatos keret, `lang="hu"`, `color-scheme: light`, rejtett előnézet kitöltővel, táblázatos gombok |
| 5.6 Megerősítési emlékeztetők | ✅ | Kettő (24 és 72 óra), törlés 24 órával a második után; leiratkozó link, `List-Unsubscribe` fejléc, pontos határidő a szövegben |
| 5.7 Megerősítő oldal útmutatása | ✅ | Érvénytelen linknél az ingyenes alapozó oldalára mutató link |
| 5.8 Gmail válaszcím | ⏸ nem változott | Az `akardosbalint.hu` gyökérdomain MX-rekordja a Resend levélfogadására mutat (`receive-apne1.forge.rmta.net`), ezért a `balint@akardosbalint.hu` címre küldött válaszok nem a Zoho-postafiókba érkeznének. Előbb az MX-rekordot kell rendezni (vagy a Resend fogadását aldomainre tenni), utána cserélhető a válaszcím |

Ellenőrzés: `tsc` és `eslint` hibamentes; a migráció helyi PostgreSQL 16-on tesztelve (időpontszámítás időzónákkal és óraátállítással, eltolás, visszalépés és leállás, leiratkozás a bevezető és az utólevél azonosítójával, emlékeztetők és törlés, jogosultság); mind a 16 levél legenerálva (nincs gondolatjel, a táblázatok zártak, utóirat csak a 7. és 11. levélben), telefonos nézetben ellenőrizve.

## Vizsgált anyag

**Levelek és megjelenítés:**
- `src/lib/intro-letters.ts`: a 16 levél szövege (`INTRO_LETTERS`), a biztonsági lábléc (`SAFETY_NOTE`), a HTML- és szövegváltozat előállítása (`renderIntroLetter`), a levelek alján az ajánlatok.

**Kiküldés:**
- `src/lib/intro-send.ts`: `sendIntroLetters`, a `resend.batch.send` hívása, `List-Unsubscribe`, újrapróbálás.
- `src/lib/email.ts`: `sendBulk`, `sendEmail`, `renderEmail`, feladó és válaszcím.
- `src/app/api/cron/reggeli-levelek/route.ts`: negyedóránként, a pg_cron hívja.
- `src/app/api/cron/bevezeto/route.ts`: napi pótló futás.

**Feliratkozás és megerősítés:**
- `src/lib/intro-subscribe.ts`: megerősítő levél, double opt-in.
- `src/lib/intro-confirm-reminders.ts`, `src/app/api/cron/megerosites`: megerősítési emlékeztetők.
- `src/app/(site)/bevezeto/megerosites/page.tsx`: megerősítés, az 1. levél azonnal.

**Leiratkozás:**
- `src/app/(site)/bevezeto/leiratkozas/*`
- `src/app/api/bevezeto/leiratkozas/route.ts` (RFC 8058)

**Események:** `src/app/api/webhooks/resend/route.ts`.

**Felület:**
- `src/app/(site)/ingyenes/page.tsx` (landing oldal);
- `src/components/intro-signup.tsx` (űrlap);
- `src/lib/intro.ts`.

**Adatbázis (az éles definíciók, csak olvasva):**
- `subscribe_intro`, `confirm_intro`, `claim_intro_due`, `_intro_next_morning`, `intro_retry`, `unsubscribe_intro`;
- `claim_intro_confirm_reminders`, `purge_unconfirmed_intro`, `purge_intro_subscribers`, `record_intro_email_event`;
- táblák: `intro_subscribers`, `intro_sends`.

**Resend-fiók (csak olvasva):**
- Domain: `akardosbalint.hu`, ellenőrzött, régió `ap-northeast-1`. **Megnyitáskövetés: ki, kattintáskövetés: ki.**
- Webhook: a 9 eseménytípusra feliratkozva.

**Éles adatok (összesítve, név nélkül):**
- 21 feliratkozó, mind megerősítve, leiratkozás nincs.
- 77 kiküldött levél, mind kézbesítve; 0 megnyitás, 0 kattintás (a követés ki van kapcsolva).
- 0 visszapattanás, 0 spamjelentés.

React Email sablon nincs. A leveleket egy TypeScript-adatszerkezetből (`Block[]`) saját függvény rendereli inline stílusú HTML-lé és sima szöveggé. A kurzus szövege teljes egészében a repóban van, külső sablont nem kell beilleszteni.

A mérésekhez a levelek szövegét a valódi renderelővel állítottam elő (`renderIntroLetter`), ideiglenes fájlokkal a scratchpadben.

---

## 1. Vezetői összefoglaló és értékelés

| Terület | Pontszám |
|---|---|
| Gyakorlásbiztonság és kockázatminimalizálás | **8,5/10** |
| Szakmai, idegrendszeri és életmódorvosi hitelesség | **9/10** |
| Pedagógiai ív és e-mail-marketing (CRO) | **7,5/10** |
| Magyar nyelvhelyesség és stílus | **9/10** |
| Resend technikai megvalósítás és kézbesíthetőség | **7/10** |

### Erősségek

1. **A gyakorlatok kockázata eleve alacsony.** A kurzusban nincs:
   - légzésvisszatartás;
   - gyorsított vagy erőltetett légzés;
   - fordított testhelyzet;
   - mély hátrahajlás.

   A légzőgyakorlatok kezdő szintűek: orrlégzés, 4:6-os kilégzés, 5:5-ös ritmus. Mindkét légzőleckében van megállási szabály és rövidebb változat. Az epilepszia, a glaukóma és a kezeletlen magas vérnyomás klasszikus ellenjavallatai ezért nem relevánsak, és helyesen nem is szerepelnek.

   A biztonsági lábléc minden levél végére automatikusan bekerül (`intro-letters.ts:584`).
2. **Tiszta, fokozatos ív.** A sorrend:
   - érzékelés (0–1. nap);
   - keret (2.);
   - mozgás (3–5.);
   - ülés (6.);
   - légzés (7–10.);
   - figyelem (11–13.);
   - integráció (14.).

   Minden leckében van egy jól elkülönülő „Mai feladat (X perc)” blokk. A terhelés 1 perctől 15 percig nő, ugrás nélkül.
3. **Hiteles, mértéktartó tudományos keret.** Pontos hivatkozások, ígéret nélkül:
   - WHO 150–300 perc mozgás és heti 2 nap erősítés;
   - Cochrane: jóga derékfájásra;
   - Killingsworth és Gilbert 2010;
   - Goyal 2014 (JAMA Internal Medicine);
   - 7–9 óra alvás.

   A 13. nap (14. levél) érzelmi elárasztásra adott útmutatása mintaszerű: szem kinyitása, talp, körülnézés, „ez nem kudarc, hanem jó önszabályozás”.

### Top 5 kritikus megállapítás

1. **🟠 A megerősítő link már a megnyitásra megerősít, és elküldi az 1. levelet.** A céges levélszűrők (Microsoft Defender Safe Links, Mimecast és társaik) minden linket előre megnyitnak, ezért egy idegen vagy elgépelt cím is „megerősítetté” válhat. Ez gyengíti a double opt-in bizonyító erejét, és a hírnév szempontjából kockázatos (1.1 technikai).
2. **🟠 A spamjelentés és a visszapattanás nem állítja le a sorozatot.** A webhook csak statisztikát ír, a feliratkozó `next_step` mezője tovább lép. Spamjelentés után legfeljebb 14 további levél indulna. A Resend saját tiltólistája elnyeli ezeket, de a rendszer ezt nem tudja, és a hozzájárulást sem tekinti visszavontnak (5.2).
3. **🟠 A megnyitás- és kattintáskövetés ki van kapcsolva a Resend-domainen.** Ezért az admin levélstatisztika 0 megnyitást mutat. Az adatkezelési tájékoztató viszont azt írja, hogy a Resend jelzi a megnyitást és a kattintást. Emellett a domain küldési régiója Tokió (`ap-northeast-1`), a tájékoztató pedig „USA” helyszínt nevez meg (5.3).
4. **🟠 Minden lecke alján három értékesítő ajánlat áll, az üdvözlő levélben is.** Ezek a levél szövegének kb. 30–40%-át teszik ki. A landing oldal közben azt ígéri, hogy „Az utolsó levélben elmondom, hogyan léphetsz tovább”. Ez az elvárás és a valóság eltérése, rontja a bizalmat, és a levelet a Promóciók fülre sodorhatja (3.1 CRO).
5. **🟠 Három biztonsági hiány a célcsoport szempontjából:**
   - 8. levél: 5 perc hanyatt fekvés várandósság második felére vonatkozó szabály nélkül;
   - 8., 10., 11. és 13. levél: a légzésre irányuló figyelem pánikbetegségnél külső horgony nélkül;
   - az érzelmi elárasztás szabálya csak a 14. levélben jelenik meg, egy nappal az első csendes, ülő meditáció (13. levél) után; a levelekben krízisvonal sincs.

   (1.1–1.3 biztonság.)

Piros (🔴) tétel nincs. Egyik gyakorlat sem okoz hiperventilációt vagy ízületi túlterhelést, és nincs olyan küldési hiba, amely adatvesztéshez vagy tömeges hibás kiküldéshez vezetne.

---

## 2. Kritikus biztonsági és technikai riasztások

Azonnali (🔴) riasztás nincs. A következő éles kiküldés előtt ajánlott javítani, fontossági sorrendben:

| # | Terület | Riasztás | Hely |
|---|---|---|---|
| 1 | Technika | A megerősítés `GET`-re történik (linkszkennerek) | `src/app/(site)/bevezeto/megerosites/page.tsx:36-49` |
| 2 | Technika | Spamjelentés vagy visszapattanás után a sorozat folytatódik | `src/app/api/webhooks/resend/route.ts:68-71`, `record_intro_email_event` |
| 3 | Biztonság | Hanyatt fekvés várandósság második felében, szabály nélkül | `src/lib/intro-letters.ts:281` |
| 4 | Biztonság | Az elárasztás szabálya és a külső horgony csak a 14. levélben, krízisvonal nincs | `src/lib/intro-letters.ts:419`, `:443` |
| 5 | Jog és technika | Megnyitáskövetés ki van kapcsolva, a tájékoztató mást mond; a régió Tokió, nem USA | Resend domain, `src/app/(site)/adatkezeles/page.tsx:117`, `:162` |
| 6 | CRO | Három ajánlat minden lecke alján, a landing ígéretével ellentétben | `src/lib/intro-letters.ts:624-654`, `src/app/(site)/ingyenes/page.tsx:39` |

---

## 3. Leckéről leckére térkép

A „Nap” oszlop a tárgysor jelölése (az 1. levél a 0. nap). A szószám a teljes levél sima szöveges változata, zárójelben a lecke saját része. A tárgysor hossza a „(Jelenlét Alapozó 14/X. nap)” jelöléssel együtt értendő.

| Nap / levél (`intro-letters.ts`) | Tárgymező (hossz) | Tanított gyakorlat | Biztonsági státusz | Fő javítandó pont |
|---|---|---|---|---|
| 0. / 1. (`:73`) | Kezdjük egy perccel (19) | 1 perc megfigyelés ülve | 🟢 | Nincs látható biztonsági keret, csak a 13 px-es lábléc; már itt három ajánlat (420 szó, ebből 215 lecke) |
| 1. / 2. (`:104`) | Hol érzed a feszültséget a testedben? (66) | 3 × 30 mp testpásztázás napközben | 🟢 | Már az 1. leckében termékreferencia („Az Upāya Társaságban az első leckében…”); nincs előreutalás |
| 2. / 3. (`:131`) | Válassz helyet és időpontot a gyakorláshoz (71) | Hely és időpont kijelölése, 2 perc ülés | 🟢 | A bűntudat-mentesítés („ha kimarad egy nap”) itt még hiányzik |
| 3. / 4. (`:161`) | Miért a mozgással kezdünk? (55) | Vállkörzés, fej oldalra döntése, törzscsavarás, nyújtózás | 🟢 | Nyaki panasznál (kisugárzó zsibbadás) nincs megállási jel |
| 4. / 5. (`:188`) | A gerinced hat mozgásiránya (56) | Ülő hajlítás és nyújtás, oldalra dőlés, csavarás | 🟢 | A zárt csavarás várandósság alatt nyitott változattal |
| 5. / 6. (`:216`) | Erő és egyensúly két egyszerű gyakorlattal (71) | Felállás a székről (10×), egy lábon állás fal mellett | 🟢 | Rendben; a kilégzés felálláskor helyes (nincs préselés) |
| 6. / 7. (`:241`) | Hogyan ülj kényelmesen gyakorlás közben? (69) | 3 ülésmód × 2 perc | 🟢 | A feladat 8 perc; a landing „2–7 perc” ígéretét túllépi |
| 7. / 8. (`:269`) | Hogyan mozdul a tested légzés közben? (66) | 5 perc hanyatt fekve, kéz a hason, bordákon, mellkason | 🟠 | Várandósság második felében oldalt vagy félig ülve |
| 8. / 9. (`:298`) | Miért érdemes orron át lélegezni? (62) | 3 perc orrlégzés | 🟢 | „Szájlégzésnél ez elmarad” pontosítandó: „nagyrészt” |
| 9. / 10. (`:322`) | A hosszabb kilégzés megnyugtat (59) | 4:6 (vagy 3:4) légzés 4 percig | 🟢 | Megállási szabály van; a tárgysor abszolút ígéret |
| 10. / 11. (`:349`) | Lassú légzés: percenként hat légvétel (67) | 5:5 (vagy 4:4) légzés 5 percig | 🟢 | „hasba” lélegezni: pontatlan szóhasználat |
| 11. / 12. (`:376`) | Figyelj egyszerre egyetlen dologra (64) | 2 perc egyetlen tevékenységre figyelés | 🟢 | Rendben |
| 12. / 13. (`:404`) | Hová kalandozik el a figyelmed? (61) | 2 perc légzés és 5 perc légzésfigyelés | 🟠 | Az első csendes ülés; az elárasztás szabálya és a külső horgony innen hiányzik |
| 13. / 14. (`:430`) | Maradj ülve egy kicsit tovább (59) | 10 perces sorozat | 🟢 | Krízisvonal (116-123, 112) hiányzik |
| 14. / 15. (`:462`) | Állítsd össze a saját napi gyakorlásodat (70) | 15 perces saját gyakorlás | 🟢 | Rendben; a bűntudat-mentesítés jó, de későn jön |
| – / 16. (`:505`) | Hogyan tovább? Gyakoroljunk együtt egy teljes napot (51) | Nincs (továbblépés) | 🟢 | 637 szó, három út; döntési túlterhelés, de jó sorrend |
| Megerősítő levél (`intro-subscribe.ts:32`) | Erősítsd meg a feliratkozásod | Nincs | 🟢 | Rendben |
| Emlékeztető 1–3 (`intro-confirm-reminders.ts:13-47`) | Még egy kattintás hiányzik / Vár rád az első leveled / Utolsó emlékeztető… | Nincs | 🟢 | Három emlékeztető meg nem erősített címre sok; a 2. levélben a gomb az aláírás után áll |

---

## 4. Részletes találati lista

### 4.1 Gyakorlásbiztonság, ellenjavallatok, felelősségvállalás

**[Biztonság | 🟠 Fontos] 1.1 Hanyatt fekvés várandósság második felében**
- **Hely:** `src/lib/intro-letters.ts:281`
- **Eredeti szöveg:** „Feküdj le a hátadra, a térdeidet hajlítsd be, a talpad legyen a földön.”
- **Kritika:** a 20. hét után a hosszabb hanyatt fekvés a nagy vénák összenyomása miatt szédülést, rosszullétet okozhat. A blogcikk („Nem tudok elaludni”) ezt már szabályként tartalmazza, a kurzus nem. A lábléc csak a „mozgásos feladatokra” kér orvosi egyeztetést, ezt a légzőleckét nem fedi le.
- **Javaslat:** új bekezdés az 5 perces feladat után:
  > „Ha várandós vagy, a második felétől ne feküdj sokáig a hátadon: végezd a feladatot oldalt fekve vagy félig ülve, a hátad mögött párnákkal. Ha a hanyatt fekvés kényelmetlen, ugyanezt széken ülve is megfigyelheted.”

**[Biztonság | 🟠 Fontos] 1.2 Az érzelmi elárasztás szabálya és a külső horgony csak a 14. levélben jelenik meg**
- **Hely:** `src/lib/intro-letters.ts:419` (13. levél, az első csendes, ülő meditáció) és `:443` (14. levél)
- **Eredeti szöveg (13. levél):** „Utána engedd el a számolást, és figyeld a légzés érzetét ott, ahol a legtisztábban érzed: az orrlyukaidban vagy a hasadban.”
- **Kritika:**
  - Pánikbetegségnél, szorongásnál vagy feldolgozatlan traumánál a befelé, a légzésre irányuló figyelem éppen a nehéz érzeteket erősítheti fel. Ez a meditációkutatás ismert, ritka mellékhatása.
  - A 13. levél az első öt perces, csukott szemű ülés, mégis a 14. levél mondja el először, mit tegyél, ha elárad egy érzelem.
  - A biztonsági lábléc (`:33`) csak testi jeleket sorol: fájdalom, szédülés.
- **Javaslat:**
  - A 13. levél 2. lépése után:
    > „Ha a légzésre figyelve szorongani kezdesz, vagy pánikrohamaid szoktak lenni, válassz külső kapaszkodót: a talpad érintkezését a földdel, vagy a hangokat körülötted. Nyitott szemmel is gyakorolhatsz.”
  - A `SAFETY_NOTE` kiegészítése:
    > „Ha a befelé figyelés erős félelmet, régi emlékeket vagy kellemetlen érzelmeket hoz, nyisd ki a szemed, érezd a talpad, és hagyd abba. Ha lelki krízisben vagy, hívd a 116-123-as lelki elsősegély-vonalat, vagy a 112-t.”

**[Biztonság | 🟠 Fontos] 1.3 Az üdvözlő levélben nincs látható biztonsági keret**
- **Hely:** `src/lib/intro-letters.ts:33`, `:598` (megjelenítés: 13 px, szürke, a levél legvégén, az ajánlatok előtt)
- **Eredeti szöveg:** „Ha bármelyik feladat közben fájdalmat érzel, szédülsz vagy kellemetlenül érzed magad, hagyd abba, és lélegezz természetesen. […] A levelek nem helyettesítik az orvosi vizsgálatot és kezelést.”
- **Kritika:**
  - Tartalmilag a felelősségkizárás megfelelő.
  - Formailag apró betűs lábjegyzet: minden levélben ugyanott áll, ezért a második naptól senki nem olvassa el.
  - Az 1. levél a teljes kurzus szerződése, ott érdemes egyszer, a szövegben kimondani a határokat.
- **Javaslat:** az 1. levélben a „Mai feladat” előtt egy rövid, normál betűs blokk:
  > **Mielőtt elkezded**
  > „A feladatok kíméletesek, de nem helyettesítik az orvosi vagy pszichológiai ellátást. Ha bármelyik közben fájdalmat érzel, szédülsz, vagy túl sok lesz, hagyd abba, és lélegezz természetesen. Ha várandós vagy, krónikus betegséggel élsz, vagy pszichés kezelés alatt állsz, a mozgásos és a légzéses feladatok előtt kérdezd meg az orvosodat.”

**[Biztonság | 🟡 Finomhangolás] 1.4 Nyaki megállási jel**
- **Hely:** `src/lib/intro-letters.ts:177`
- **Eredeti szöveg:** „Nyak: lassan döntsd a fejed jobbra, a fület a váll felé, majd balra. Mindkét oldalon három nyugodt légzésnyi ideig maradj.”
- **Kritika:** a nyaki porckorongbetegségnél az oldalra döntés a karba sugárzó zsibbadást válthat ki, ez megállási jel. A fejkörzés helyesen kimaradt.
- **Javaslat:** a mondat után:
  > „Ha a karodba zsibbadás vagy fájdalom sugárzik, állj meg.”

**[Biztonság | 🟡 Finomhangolás] 1.5 Zárt csavarás várandósság alatt**
- **Hely:** `src/lib/intro-letters.ts:205`
- **Eredeti szöveg:** „Kilégzéskor csavarodj jobbra, a bal kezed a jobb térdeden.”
- **Kritika:** várandósság alatt a has felé záró csavarást kerülni szokás.
- **Javaslat:** a `:210` bekezdés kiegészítése:
  > „Várandósság alatt a csavarást nyitott irányba végezd: jobbra fordulva a jobb kezed kerüljön a szék háttámlájára, így a hasad szabad marad.”

### 4.2 Idegrendszeri, életmódorvosi és jógaszakmai pontosság

**[Szakma | 🟡 Finomhangolás] 2.1 A légzési szinusaritmia és a vagus**
- **Hely:** `src/lib/intro-letters.ts:328`
- **Eredeti szöveg:** „Ezt a természetes ingadozást a bolygóideg, a nervus vagus szabályozza, amely a szervezet nyugalmi, regeneráló üzemmódjáért felel. Ha a kilégzésed hosszabb, mint a belégzésed, többet időzöl ebben a lassító szakaszban.”
- **Kritika:**
  - A mondat lényegében helyes, de egyetlen idegre egyszerűsíti a teljes paraszimpatikus rendszert („felel”).
  - A kilégzés és a belégzés arányának önálló hatása a vizsgálatokban vegyes; a légzés lassítása erősebb, jobban igazolt tényező.
- **Javaslat:**
  > „Ezt a természetes ingadozást főként a bolygóideg, a nervus vagus közvetíti, amely a szervezet nyugalmi, regeneráló működésének egyik fő idege. Ha a kilégzésed kicsit hosszabb, mint a belégzésed, és közben lassan lélegzel, a tested könnyebben vált ebbe a nyugalmi működésbe.”

**[Szakma | 🟡 Finomhangolás] 2.2 Nitrogén-monoxid**
- **Hely:** `src/lib/intro-letters.ts:304`
- **Eredeti szöveg:** „…és ott a vérerek tágulását segíti. Szájlégzésnél ez elmarad.”
- **Kritika:** szájlégzésnél a tüdőbe jutó nitrogén-monoxid mennyisége jelentősen csökken, de nem nulla.
- **Javaslat:**
  > „…és ott a jól szellőző részek vérereinek tágulását segíti. Szájlégzésnél ennek nagy része elmarad.”

**[Szakma | 🟡 Finomhangolás] 2.3 Az alapértelmezett hálózat megszemélyesítése**
- **Hely:** `src/lib/intro-letters.ts:410`
- **Eredeti szöveg:** „Az agyban ilyenkor egy jellemző agyi hálózat, az úgynevezett alapértelmezett hálózat aktív: ez tervez, emlékezik, és sokszor rágódik.”
- **Kritika:**
  - A hálózat nem „tervez” és nem „rágódik”: aktivitása ezekkel a belső gondolkodási folyamatokkal jár együtt.
  - Ez ismert neuro-leegyszerűsítés.
  - Szóismétlés is van benne („agyi hálózat … hálózat”).
- **Javaslat:**
  > „Ilyenkor az agyban jellemzően az úgynevezett alapértelmezett hálózat aktívabb, amelynek működése a tervezéssel, az emlékekkel és a rágódással jár együtt.”

**[Szakma | 🟡 Finomhangolás] 2.4 „hasba” lélegezni**
- **Hely:** `src/lib/intro-letters.ts:364`
- **Eredeti szöveg:** „Ülj le a saját ülésedben, és lélegezz orron át, hasba.”
- **Kritika:** a levegő a tüdőbe jut; a has a rekeszizom süllyedése miatt mozdul. A 8. levél ezt pontosan elmagyarázza; itt a köznyelvi rövidítés visszalép.
- **Javaslat:**
  > „Ülj le a saját ülésedben, és lélegezz orron át, úgy, hogy belégzéskor a hasad és az alsó bordáid mozduljanak.”

**[Szakma | 🟡 Finomhangolás] 2.5 Abszolút ígéret a tárgysorban**
- **Hely:** `src/lib/intro-letters.ts:323`
- **Eredeti szöveg:** „A hosszabb kilégzés megnyugtat”
- **Kritika:** gyógyítási ígéret nincs benne, de kijelentő, mindenkire érvényes hatást állít. A ház hangnemszabálya a mértéktartó megfogalmazást kéri.
- **Javaslat:** „Hogyan segít megnyugodni a hosszabb kilégzés?”

### 4.3 Pedagógiai ív, e-mail-marketing és konverzió

**[CRO | 🟠 Fontos] 3.1 Három ajánlat minden lecke alján, az ígérettel ellentétben**
- **Hely:**
  - `src/lib/intro-letters.ts:624-654` (minden levélben az utolsó kivételével);
  - ígéret: `src/app/(site)/ingyenes/page.tsx:39`.
- **Eredeti szöveg / kód:**
  - `if (step < INTRO_LETTERS.length) { offers.forEach(...) }`;
  - a landing GYIK-je: „Az utolsó levélben elmondom, hogyan léphetsz tovább […] Ezek csak lehetőségek, semmire nem köteleznek.”
- **Kritika:**
  - A leckék saját része 154–290 szó, a levelek egésze 364–511 szó. A különbség nagy része a három ajánlat (kb. 130 szó) és a lábléc.
  - Az üdvözlő levélben, még az első érték átadása előtt, három fizetős lehetőség áll.
  - A „Évek óta meditálsz? Itt a következő lépésed.” blokk minden nap a kezdőknek szóló levélben jelenik meg.
  - Mindez gyengíti a „tapasztalat, nem tanácsadás” hangnemet. A három link és a sablonos ajánlószöveg a Gmailben a Promóciók fül felé tolja a levelet, ami a megnyitásokat és a végigolvasást rontja.
- **Javaslat:**
  - A leckékben egyetlen, egysoros, váltakozó P.S. legyen. Például:
    > „P.S. Ha élőben is gyakorolnál velem, havonta egy Meditációs Esten kis csoportban együtt meditálunk Budapesten: [Megnézem a következő Meditációs Estet]”
  - Az 1–3. levélből maradjon ki teljesen.
  - Kódban az ajánlatok csak a 7., 11. és 15. levélben, egyenként:
    ```ts
    const OFFER_BY_STEP: Record<number, number> = { 7: 0, 11: 1, 15: 0 };
    const pick = OFFER_BY_STEP[step];
    if (pick !== undefined) {
      const o = offers[pick];
      html.push(`<p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #e4e0d6;font-size:15px">P.S. ${esc(o.lead)} <a href="${esc(o.href)}" style="color:#1c2520;font-weight:bold">${esc(o.label)}</a></p>`);
      text.push(`P.S. ${o.lead}\n${o.label}: ${o.href}`);
    }
    ```
  - Ha a sűrű ajánlás üzleti döntés, a landing GYIK-jét kell hozzáigazítani: „Minden levél alján röviden jelzem, hol gyakorolhatsz velem élőben; az utolsó levélben részletesen elmondom, hogyan léphetsz tovább.”

**[Pedagógia | 🟠 Fontos] 3.2 A bűntudat-mentesítés túl későn jön**
- **Hely:** `src/lib/intro-letters.ts:490` (csak a 15. levélben); a levelek naponta, a haladástól függetlenül érkeznek (`claim_intro_due`).
- **Eredeti szöveg:** „Ha nem sikerült minden nap, semmi baj. Ez minden kezdőnél így van.”
- **Kritika:** a lemorzsolódás a 2–5. napon a legnagyobb. Aki egy napot kihagy, a következő levélben már egy épülő sorozat közepén találja magát, és könnyen feladja.
- **Javaslat:** a 3. levél (`:155`) után új bekezdés:
  > „Ha egy nap kimarad, nem kell pótolnod. Csak folytasd a következő levéllel, ott, ahol épp tartasz. A levelek a postafiókodban maradnak, bármikor visszatérhetsz hozzájuk.”

  A 8. levél elejére egy mondat:
  > „Ha az elmúlt napokban nem jutott időd a mozgásra, semmi baj: a mai feladat anélkül is működik.”

**[CRO | 🟡 Finomhangolás] 3.3 Előreutalás csak 5 levélben**
- **Hely:** van az 1. (`:99`), 3. (`:155`), 7. (`:264`), 14. (`:456`) és 15. (`:500`) levélben; hiányzik a 2., 4., 5., 6., 8., 9., 10., 11., 12. és 13. levélből.
- **Kritika:** egy rövid előzetes („holnap…”) bizonyítottan növeli a következő levél megnyitását, és értelmet ad a sorrendnek.
- **Javaslat:** az aláírás előtt egy mondat. Kész szövegek:

  | Levél | Mondat |
  |---|---|
  | 2. | „Holnap kijelöljük a helyet és az időpontot, ahol a következő két hét gyakorlása történik.” |
  | 4. | „Holnap a gerinced hat mozgásirányát nézzük meg, széken ülve.” |
  | 5. | „Holnap két egyszerű gyakorlat jön az erőért és az egyensúlyért.” |
  | 6. | „Holnap megkeressük a neked kényelmes ülést, mert erre épül a légzés és a meditáció.” |
  | 8. | „Holnap megnézzük, miért érdemes orron át lélegezni.” |
  | 9. | „Holnap egy egyszerű ritmust tanulsz, amellyel lassíthatod a légzésed.” |
  | 10. | „Holnap egy még lassabb, kutatásokban sokat vizsgált ritmus jön.” |
  | 11. | „Holnap a légzésről a figyelemre lépünk, egy pohár vízzel.” |
  | 12. | „Holnap először ülsz le csendben néhány percre.” |
  | 13. | „Holnap kicsit tovább ülünk, és megnézzük, mit kezdj a nyugtalansággal és az álmossággal.” |

**[CRO | 🟡 Finomhangolás] 3.4 Időigény: a landing ígérete és a levelek eltérnek**
- **Hely:**
  - `src/app/(site)/ingyenes/page.tsx:47` és `:112`;
  - `src/lib/intro-letters.ts:260` (8 perc), `:448` (10 perc), `:468` (15 perc).
- **Eredeti szöveg:** „A legtöbb feladat 2 és 7 perc között van, a végén 10 percig tart.” és „Naponta legfeljebb néhány perc”.
- **Kritika:** a 6. nap 8, a 13. nap 10, a 14. nap 15 perc.
- **Javaslat:**
  - GYIK:
    > „A legtöbb feladat 1 és 8 perc között van; a végén a saját napi gyakorlásod kb. 15 perc.”
  - Pipás lista:
    > „Naponta 1–15 perc, fokozatosan növelve”

**[CRO | 🟡 Finomhangolás] 3.5 Termékreferencia az 1. leckében**
- **Hely:** `src/lib/intro-letters.ts:113`
- **Eredeti szöveg:** „Az Upāya Társaságban az első leckében megnézzük, mi történik ilyenkor benned.”
- **Kritika:** a bevezető első leckéje egy fizetős program tartalmára utal. A cél (a jelzések észrevétele) a termék említése nélkül is érthető.
- **Javaslat:**
  > „Hogy ezt a hétköznapokban is használni tudd, előbb meg kell tanulnod észrevenni a saját jelzéseidet. A következő napok mozgásos, légzési és figyelemfejlesztő feladatai is erre a képességre épülnek.”

**[CRO | 🟡 Finomhangolás] 3.6 A záró levél döntési terhe**
- **Hely:** `src/lib/intro-letters.ts:505-566` (637 szó, három gomb, két lista)
- **Kritika:**
  - A sorrend helyes: Tréning, Meditációs Est, Skool, ahogy a ház ajánlási sorrendje kéri.
  - A hangnem nyomulásmentes („ha most egyiket sem érzed időszerűnek, az is rendben van”).
  - A hossz és a hat pontos Skool-lista azonban a fő ajánlatról (Tréning) viszi el a figyelmet.
- **Javaslat:** a Skool-rész listája (`:547-556`) rövidebb formában:
  > „A közösségben hetente élő közös meditáció, havonta kérdezz-felelek, ászana-videótár és recepttár vár, valamint havi közös túra és negyedéves személyes találkozó.”

**[CRO | 🟡 Finomhangolás] 3.7 Tárgysor: a jelölés elnyomja a tartalmat**
- **Hely:** `src/lib/intro-letters.ts:48-49`, `:664`
- **Eredeti kód:** `` `Jelenlét Alapozó ${INTRO.days}/${step - 1}. nap` `` → például „Hol érzed a feszültséget a testedben? (Jelenlét Alapozó 14/1. nap)”, 66 karakter.
- **Kritika:**
  - Telefonon kb. 35–45 karakter látszik, így a jelölés legtöbbször levágódik, ugyanakkor a 14 jelölt tárgysorból 10 hosszabb 60 karakternél.
  - A „14/1.” forma magyarul szokatlan („14 per 1”).
  - A „Jelenlét Alapozó” név eltér a termék nevétől (A Jelenlét Alapjai) és a menüponttól (Ingyenes alapozó).
- **Javaslat:** a formát Bálint döntése rögzíti (2026. december 12.), ezért csak javaslat:
  - a jelölés a tárgysor elejére és rövidebben, például „1/14 · Hol érzed a feszültséget a testedben?”;
  - vagy marad a végén, de „(1. nap a 14-ből)” alakban.

**[CRO | 🟡 Finomhangolás] 3.8 4:30-as kiküldés és a nyugodt felület elve**
- **Hely:** `_intro_next_morning` (adatbázis), `src/app/(site)/bevezeto/megerosites/page.tsx:62`
- **Kritika:**
  - Aki a telefonján bekapcsolva hagyja az e-mail-értesítést, 4:30-kor jelzést kaphat. Ez ütközik a ház „nincs tolakodó értesítés” elvével és a kurzus alvásról szóló üzenetével (14. levél).
  - A hajnali küldés nem rontja a kézbesíthetőséget, de a megnyitás jellemzően a reggeli csúcsban történik.
- **Javaslat:** ha a cél, hogy „reggel ott legyen”, a 6:00 helyi idő ugyanezt adja, éjszakai jelzés nélkül. Ez Bálint döntése; csak a kockázatot jelzem.

### 4.4 Magyar nyelvhelyesség és stílus

A tegezés minden levélben, a láblécben és a leiratkozó oldalon is egységes. Angol rendszerszöveg nincs („Leiratkozás”, „Egy pillanat…”, „Megerősítem a feliratkozást”). A ház szabálya szerint gondolatjel nem szerepel; a tartományok „és … között” vagy kötőjeles alakban állnak. A javítások az 5. pont táblázatában vannak.

### 4.5 Resend technikai megvalósítás és kézbesíthetőség

**[Technika | 🟠 Fontos] 5.1 A megerősítés `GET`-re történik (linkszkennerek)**
- **Hely:** `src/app/(site)/bevezeto/megerosites/page.tsx:36-49`, `:52-54`
- **Eredeti kód:**
  ```ts
  export default async function IntroConfirmPage({ searchParams }) {
    const sp = await searchParams;
    const r = await confirm(sp.t); // confirm_intro + sendIntroLetters(step 1)
  ```
- **Kritika:**
  - A céges és egyes ingyenes levelezők biztonsági szkennerei (Microsoft Defender Safe Links, Mimecast, Proofpoint, Barracuda) a beérkező levelek linkjeit automatikusan megnyitják.
  - Így egy feliratkozás úgy is megerősítetté válhat, és megkapja az 1. levelet, hogy a címzett soha nem kattintott. Rosszindulatú vagy elgépelt feliratkozásnál a double opt-in így nem bizonyítja a hozzájárulást, és spamjelentéshez vezethet.
  - A leiratkozásnál a kód ezt már helyesen kezeli: gombnyomás és `POST` (`leiratkozas/page.tsx:7`).
- **Javaslat:** a megerősítés is gombnyomásra történjen, ugyanúgy, mint a leiratkozás:
  ```tsx
  // page.tsx: csak megjeleníti a gombot, nem erősít meg
  export default async function IntroConfirmPage({ searchParams }) {
    const t = typeof (await searchParams).t === "string" ? (await searchParams).t : "";
    return (
      <main className="py-16">
        <PageHeader eyebrow={INTRO.name} title="Még egy kattintás">
          <p>Kattints a gombra, és indul az első levél.</p>
        </PageHeader>
        <GildedCard className="mt-10 max-w-xl p-8"><ConfirmForm token={t} /></GildedCard>
      </main>
    );
  }
  // actions.ts: confirmIntro(token) server action → confirm_intro + sendIntroLetters(step 1), utána a mai „Köszönöm” tartalom
  ```
  Ha a gyorsabb élmény a fontosabb: kliensoldali, automatikus `POST` az oldal betöltésekor (`useEffect` → server action). A szkennerek többsége nem futtat JavaScriptet, az ember viszont nem érzékel különbséget.

**[Technika | 🟠 Fontos] 5.2 Spamjelentés vagy visszapattanás után a sorozat folytatódik**
- **Hely:**
  - `src/app/api/webhooks/resend/route.ts:68-71`;
  - adatbázis: `record_intro_email_event` (csak az `intro_sends` statisztikai mezőit írja), `claim_intro_due` (nem nézi a panaszt).
- **Eredeti kód:**
  ```sql
  complained_at = case when p_type = 'email.complained' then coalesce(s.complained_at, p_at) else s.complained_at end
  where s.resend_id = p_resend_id;
  ```
- **Kritika:**
  - A spamjelentés a GDPR szerint a hozzájárulás visszavonásának tekintendő, a tartós visszapattanás pedig halott címet jelez.
  - A rendszer mégis tovább lépteti a feliratkozót, és a bevezető utáni levelek (`marketing_consent_at`) is mehetnek neki.
  - A Resend saját tiltólistája a leveleket elnyeli (`email.suppressed`), de ezt a rendszer nem tudja, és a statisztikában „kiküldöttként” szerepelnek.
- **Javaslat:** új migráció. A `record_intro_email_event` végére:
  ```sql
  if p_type in ('email.complained', 'email.bounced', 'email.suppressed') then
    update public.intro_subscribers sub
       set unsubscribed_at = coalesce(sub.unsubscribed_at, p_at), next_step = null, next_send_at = null
      from public.intro_sends s
     where s.resend_id = p_resend_id and s.subscriber_id = sub.id;
  end if;
  ```
  Ehhez a webhookban az `INTRO_EVENTS` halmazba (`route.ts:15`) az `email.suppressed` is kerüljön be. A visszapattanásnál a Resend `bounce.type` mezője alapján érdemes csak a tartós (Permanent) típust leállítani.

**[Technika és jog | 🟠 Fontos] 5.3 A megnyitás- és kattintáskövetés ki van kapcsolva; a tájékoztató mást mond; a régió**
- **Hely:**
  - Resend domain `akardosbalint.hu`: „Open Tracking: false, Click Tracking: false”, régió `ap-northeast-1`;
  - `src/app/(site)/adatkezeles/page.tsx:117`, `:125`, `:162`;
  - az admin levélstatisztika (`/admin/statisztika`, Levelek).
- **Eredeti szöveg (tájékoztató):** „a levélküldő (Resend) azt is jelzi, hogy egy levél kézbesült-e, megnyitottad-e, és rákattintottál-e a benne lévő linkekre”; „Resend (tranzakciós e-mailek, USA; …)”.
- **Kritika:**
  - Éles adat: 77 kézbesített bevezető levél, 0 megnyitás, 0 kattintás. A webhook fel van iratkozva az `email.opened` és `email.clicked` eseményre, de a domainen a követés ki van kapcsolva, így ilyen esemény nem jön. Az admin „megnyitás” és „kattintás” oszlopai ezért félrevezetők.
  - A tájékoztató többet állít, mint ami történik. Ez kisebb hiba, mint a fordítottja, de pontatlan.
  - A domain küldési régiója Tokió. Japánra van uniós megfelelőségi határozat, tehát jogalap van, de a tájékoztató csak az USA-t nevezi meg.
- **Javaslat:** két lehetőség.
  - **A)** A ház süti- és követésmentes szemléletéhez illő: a követés kikapcsolva marad.
    - Az admin felületen a megnyitás és kattintás oszlop helyén a „nincs mérve” felirat áll.
    - A tájékoztató `:117` sora: „…a levélküldő (Resend) azt jelzi, hogy egy levél kézbesült-e vagy visszapattant-e; azt, hogy megnyitottad-e, és melyik linkre kattintottál, nem mérem.”
  - **B)** A Resend-domainen a követés bekapcsolva (Domain → Configuration → Open/Click tracking); a tájékoztató marad.

  Mindkét esetben a `:162` sor:
  > „Resend (tranzakciós e-mailek; a cég székhelye az USA, a levelek küldése Japánból (Tokió) történik; az USA-ba továbbítás az EU és az USA közötti adatvédelmi keretrendszer, Japánba az uniós megfelelőségi határozat alapján)”

  Vagy egyszerűbben: a domain régiója EU-ra (`eu-west-1`) váltható. Ehhez a Resendben új domaint kell felvenni, és a DNS-rekordokat újra beállítani.

**[Technika | 🟡 Finomhangolás] 5.4 Nincs idempotenciakulcs; az újrapróbálásnak nincs felső határa**
- **Hely:** `src/lib/email.ts:78`, `src/lib/intro-send.ts:38-41`, `intro_retry`
- **Eredeti kód:**
  ```ts
  const r = await sendBulk(messages);
  if (r.failed > 0) { await Promise.all(chunk.map((it) => admin.rpc("intro_retry", { p_id: it.id, p_step: it.step }))); }
  ```
- **Kritika:**
  - Ha a Resend elfogadta a csomagot, de a válasz elveszett (hálózati hiba, időtúllépés), a teljes 100-as csomag 15 perc múlva újra kimegy: kettőzött levél.
  - Ha egy cím miatt a csomag rendszeresen elbukik (a batch-küldés egészében hibázik), negyedóránként végtelen újrapróbálás kezdődik, és a csomag többi 99 címzettje sem kapja meg a levelet.
  - Ha a folyamat a lefoglalás (`claim_intro_due`) és a küldés között áll le, az a levél elveszik (legfeljebb egyszer küldés). Ritka, de jó tudni.
- **Javaslat:**
  - Idempotenciakulcs a csomagra (a Resend Node SDK `batch.send(payload, { idempotencyKey })` és `emails.send(payload, { idempotencyKey })` paramétere; a telepített SDK-verzióban ellenőrizni kell):
    ```ts
    const key = `intro-${chunk.map((it) => `${it.id}:${it.step}`).join(",")}`;
    const hash = createHash("sha256").update(key).digest("hex").slice(0, 48);
    await resend.batch.send(payloads, { idempotencyKey: hash });
    ```
  - Újrapróbálási számláló az `intro_subscribers` táblában (`send_attempts`). 3 hibás próbálkozás után a csomag helyett egyesével (`emails.send`) küldjük, és a hibás címet leállítjuk.

**[Technika | 🟡 Finomhangolás] 5.5 HTML-szerkezet: levelezőprogramok és sötét mód**
- **Hely:** `src/lib/intro-letters.ts:657-662`, `src/lib/email.ts:18-29`
- **Eredeti kód:**
  ```html
  <div style="display:none;max-height:0;overflow:hidden">…preview…</div>
  <div style="background:#faf9f6;padding:32px 20px"><div style="max-width:600px;margin:0 auto;…">
  ```
- **Kritika:**
  - **Outlook (Windows):** nem veszi figyelembe a `div` `max-width` és `margin:auto` beállítását, ezért a szöveg teljes szélességben fut. A gombok `padding` és `border-radius` értéke is elvész, a gomb sima linkké válik.
  - **Előnézet (preheader):** nincs utána töltelék (`&#847;&zwnj;&nbsp;`), így a levelezők az előnézet után a levél első sorát is mutatják („Kedves Anna!”).
  - **Sötét mód:** nincs `<meta name="color-scheme" content="light dark">`, és nincs `<html lang="hu">`. A Gmail és az Apple Mail sötét módja maga fordítja a színeket. A sötét zöld gomb (`#1c2520`) a sötét háttéren alig válik el, a 13 px-es szürke biztonsági szöveg (`#4d544f`) kontrasztja romlik.
  - Képek nincsenek (nincs `alt`-hiány), a linkek abszolútak.
- **Javaslat:** táblás keret és golyóálló gomb:
  ```html
  <!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"></head>
  <body style="margin:0;background:#faf9f6">
  <div style="display:none;max-height:0;overflow:hidden">${preview}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf9f6"><tr><td align="center" style="padding:32px 20px">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%"><tr><td style="font-family:Georgia,serif;font-size:17px;line-height:1.65;color:#1f2421">
  …
  </td></tr></table></td></tr></table></body></html>
  ```
  Gomb:
  ```html
  <table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#1c2520" style="border-radius:6px">
    <a href="…" style="display:inline-block;padding:12px 20px;color:#faf9f6;text-decoration:none;font-family:Arial,sans-serif;font-size:15px">…</a>
  </td></tr></table>
  ```
  Alternatíva: a renderelő átírása React Emailre (`@react-email/components`: `Html`, `Preview`, `Container`, `Button`), amely ezt magától megoldja.

**[Technika | 🟡 Finomhangolás] 5.6 Megerősítési emlékeztetők: szám, leiratkozás, sorrend**
- **Hely:** `src/lib/intro-confirm-reminders.ts:13-47`, `:62-65`
- **Eredeti szöveg (2. emlékeztető):**
  ```ts
  "Ha még szeretnéd, egy kattintással megerősítheted:",
  "Bálint",
  ```
- **Kritika:**
  - **Gombsorrend:** a `renderEmail` a gombot a bekezdések után teszi, így a kettőspont után az aláírás jön, és csak utána a gomb.
  - **Leiratkozás:** az emlékeztető olyan címre megy, amely nem erősítette meg a hozzájárulását. Ezekben nincs `List-Unsubscribe` fejléc és „nem kérem” link, pedig a `claim_intro_confirm_reminders` visszaadja az `unsubscribe_token` értéket.
  - **Darabszám:** három emlékeztető egy meg nem erősített címre a kézbesíthetőségi gyakorlatban sok; egy, legfeljebb kettő a szokásos.
  - **Határidő:** az 1. emlékeztető „egy héten belül” törlést ígér, a valóságban a törlés kb. 8 nap után történik.
- **Javaslat:**
  - A 2. emlékeztetőben az utolsó két sor helyett: „Ha még szeretnéd, az alábbi gombbal megerősítheted.”, a „Bálint” aláírás a bekezdések végén. A `renderEmail` jelenlegi sorrendjében az aláírás így is a gomb fölé kerül; a gomb előtti kettőspontot el kell hagyni.
  - A `sendEmail` kapjon `headers` paramétert, és itt menjen a `List-Unsubscribe` fejléc a `/api/bevezeto/leiratkozas?t=${r.unsubscribe_token}` címmel. A szövegbe pedig egy mondat: „Ha nem kéred, kattints ide, és törlöm a címed.”
  - Megfontolandó a 3. emlékeztető elhagyása (24 és 72 óra).

**[Technika | 🟡 Finomhangolás] 5.7 A megerősítő oldal hibás útmutatása**
- **Hely:**
  - `src/app/(site)/bevezeto/megerosites/page.tsx:66`;
  - `src/lib/intro.ts:17` (`INTRO_HIDDEN_PATHS` tartalmazza a `/bevezeto` útvonalat).
- **Eredeti szöveg:** „Iratkozz fel újra az oldal alján, és küldök egy új megerősítő levelet.”
- **Kritika:** a `/bevezeto` alatti oldalakon a lábléc feliratkozó része rejtve van, tehát az oldal alján nincs űrlap.
- **Javaslat:**
  > „Lehet, hogy a link elírással érkezett, vagy már lejárt. Iratkozz fel újra az ingyenes alapozó oldalán, és küldök egy új megerősítő levelet.”

  Linkkel: `<a href="/ingyenes">`.

**[Technika | 🟡 Finomhangolás] 5.8 A válaszcím személyes Gmail-cím**
- **Hely:** `src/lib/email.ts:9`, `src/lib/site.ts:41`
- **Eredeti kód:** `const REPLY_TO = SITE.email;` → egy `@gmail.com` cím.
- **Kritika:**
  - Minden levél arra kér, hogy válaszolj; a válaszok egy személyes, nem domaines postafiókba érkeznek, és a cím minden feliratkozónál megjelenik.
  - A kézbesítést nem rontja, de a márka következetessége és az adatkezelés szempontjából a domaines cím (`balint@akardosbalint.hu`, Zoho) a jobb.
- **Javaslat:** `const REPLY_TO = "Kardos Bálint <balint@akardosbalint.hu>";`, vagy továbbítás a Zohóból a Gmailbe.

**Rendben lévő technikai elemek:**
- Minden kurzuslevélnek van sima szöveges változata.
- `List-Unsubscribe` és `List-Unsubscribe-Post` (RFC 8058) a kurzuslevelekben (`intro-send.ts:35`), a link `POST`-ra iratkoztat le, `GET`-re csak oldalra visz.
- A `from` hitelesített domaines cím.
- A HTML-be kerülő név escape-elve (`esc`).
- A keresztnév kötelező, 1–60 karakter, ezért nincs szükség helyettesítő névre.
- Időzóna: az adatbázis helyi 4:30-at számol IANA-zónával; ha a zóna ismeretlen, Budapest szerint, és a nyári időszámítás váltását is kezeli.
- Kettőzött küldés ellen: `for update skip locked`.
- Webhook: Svix-aláírás, állandó idejű összevetés, 5 perces időablak.

---

## 5. Magyar nyelvészeti javítótábla

| Fájl:sor | Eredeti szöveg | Javított változat | Indoklás |
|---|---|---|---|
| `src/lib/intro-letters.ts:145` | Elég egy sarok, ahol kinyújthatod a karod, és lefekhetsz egy takaróra, mellette egy szék vagy egy párna, ahol néhány percig nem zavarnak. | Elég egy sarok, ahol kinyújthatod a karod, és lefekhetsz egy takaróra. Mellé egy szék vagy egy párna, és néhány perc, amikor nem zavarnak. | Két „ahol” egy mondatban; a hosszú mondat mobilon nehezen követhető |
| `src/lib/intro-letters.ts:262` | Figyeld, melyikben tudsz a legkevesebb mocorgással, nyugodtan ülni. | Figyeld, melyikben tudsz a legkevesebb mocorgással nyugodtan ülni. | Fölösleges vessző a határozók között (AkH. 12., 244.) |
| `src/lib/intro-letters.ts:309` | Mai feladat (3 perc ülve, és figyelem napközben) | Mai feladat (3 perc ülve és figyelem napközben) | Egyszerű mellérendelésben az „és” elé nem kell vessző |
| `src/lib/intro-letters.ts:364` | lélegezz orron át, hasba. | lélegezz orron át, úgy, hogy belégzéskor a hasad mozduljon. | Szakmai pontosság (lásd 2.4) |
| `src/lib/intro-letters.ts:410` | egy jellemző agyi hálózat, az úgynevezett alapértelmezett hálózat aktív | az úgynevezett alapértelmezett hálózat aktívabb | Szóismétlés; pontosság (lásd 2.3) |
| `src/lib/intro-letters.ts:558` | 4×60 perc egyéni konzultáció | 4 × 60 perc egyéni konzultáció | A kurzus máshol szóközzel írja („3 × 30 másodperc”, `:115`); egységesítés |
| `src/lib/intro-letters.ts:323` | A hosszabb kilégzés megnyugtat | Hogyan segít megnyugodni a hosszabb kilégzés? | Mértéktartó hangnem, ígéret nélkül (lásd 2.5) |
| `src/lib/intro-letters.ts:49` | Jelenlét Alapozó 14/1. nap | 1. nap a 14-ből (vagy: 1/14) | A „14/1.” magyarul szokatlan; a termék neve A Jelenlét Alapjai (Bálint döntése alapján csak javaslat) |
| `src/lib/intro-letters.ts:640` | Évek óta meditálsz? Itt a következő lépésed. | Ha már évek óta meditálsz: | Kezdőknek szóló levélben a kérdés kívülálló; ha marad, kevésbé reklámszerű bevezetés |
| `src/lib/intro-confirm-reminders.ts:21` | ha a címet egy héten belül nem erősíted meg, törlöm a listámról. | ha a címet nyolc napon belül nem erősíted meg, törlöm a listámról. | A tényleges törlés 168 + 24 óra után történik |
| `src/lib/intro-confirm-reminders.ts:32-33` | Ha még szeretnéd, egy kattintással megerősítheted: / Bálint | Ha még szeretnéd, az alábbi gombbal megerősítheted. / Bálint | A kettőspont után az aláírás jönne, nem a gomb |
| `src/app/(site)/bevezeto/megerosites/page.tsx:66` | Iratkozz fel újra az oldal alján | Iratkozz fel újra az ingyenes alapozó oldalán | Ezen az oldalon nincs űrlap az oldal alján (lásd 5.7) |
| `src/app/(site)/ingyenes/page.tsx:47` | A legtöbb feladat 2 és 7 perc között van, a végén 10 percig tart. | A legtöbb feladat 1 és 8 perc között van; a végén a saját napi gyakorlásod kb. 15 perc. | Egyezés a levelekkel (lásd 3.4) |
| `src/app/(site)/ingyenes/page.tsx:63` | Az e-mail-címedet csak a bevezető leveleihez használom. | Az e-mail-címedet csak a bevezető leveleihez használom, kivéve, ha külön kéred a későbbi leveleket is. | Pontosság a külön marketing-hozzájárulás miatt |

A ház szabálya szerint gondolatjel (–, —) a felhasználónak látható szövegben nem szerepelhet. Ezért a táblázat nem javasol nagykötőjelet; az audit-sablon erre vonatkozó pontja itt nem alkalmazható. A tartományok („1 és 8 perc között”, „1–15 perc”) a ház gyakorlatát követik.

---

## 6. Javasolt sorrend

1. **Technika:**
   - 5.1 megerősítés gombbal;
   - 5.2 spamjelentés és visszapattanás után leállítás;
   - 5.3 döntés a követésről és a tájékoztató pontosítása.

   Egy kódmódosítás és egy migráció; éles migráció és élesítés csak Bálint jóváhagyásával.
2. **Biztonság:**
   - 1.1 várandósság;
   - 1.2 külső horgony és krízisvonal;
   - 1.3 „Mielőtt elkezded” blokk.

   Csak szöveg, a `src/lib/intro-letters.ts`-ben.
3. **CRO és pedagógia:**
   - 3.1 ajánlatok ritkítása;
   - 3.2 bűntudat-mentesítés;
   - 3.3 előreutalások;
   - 3.4 időigény a landingen.
4. **Finomhangolás:**
   - 2.1–2.5 szakmai pontosítás;
   - 5.4–5.8 technika;
   - a nyelvi táblázat.

A javítás után ellenőrzés:
- a 16 levél újrarenderelése (`renderIntroLetter`), szó- és tárgysorhossz;
- próbalevél Gmailbe, Outlookba és Apple Mailbe, világos és sötét módban;
- egy teszt-feliratkozás teljes útja: feliratkozás, megerősítés gombbal, 1. levél, leiratkozás `POST`-tal.
