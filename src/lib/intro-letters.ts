import "server-only";
import { COMMUNITY } from "@/lib/community";

/**
 * „A nyugalom alapjai”: az ingyenes, 7 napos e-mailes bevezető 8 levele (2026. december 5.).
 * Ütemezés: 1. levél a megerősítéskor, utána naponta (1–7. nap; 2026. december 10. előtt kétnaponta, 14 nap alatt).
 * Nem a Skool-tananyagot tanítják, hanem felkészítenek rá (hely, időpont, ülés, testérzékelés, figyelem); gyakorlatnév nem szerepel bennük.
 * A {név} helyére a feliratkozó keresztneve kerül.
 */
type Block =
  | { p: string }
  | { h: string }
  | { ul: string[] }
  | { ol: string[] }
  | { small: string }
  | { button: { label: string; href: string } };

export type IntroLetter = { subject: string; preview: string; blocks: Block[] };

const skool = COMMUNITY.skoolUrl ?? "https://akardosbalint.hu/#tagsag";

export const INTRO_LETTERS: IntroLetter[] = [
  {
    subject: "Kezdjük egy perccel",
    preview: "7 nap, 8 levél, és felkészülten kezdhetsz.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Örülök, hogy itt vagy. A nevem Kardos Bálint. Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok." },
      {
        p: "A következő 7 napban minden nap küldök egy rövid levelet. Ezekben még nem tanítok légzőgyakorlatokat és meditációt. Azt készítjük elő, amire ezekhez szükséged lesz: egy helyet és egy időpontot a gyakorláshoz, egy kényelmes ülést, és azt a képességet, hogy észrevedd, mi történik a testedben.",
      },
      {
        p: "Sokan ott akadnak el, hogy rögtön egy húszperces meditációval kezdenek, és a harmadik napon feladják. Ha az alapok megvannak, a gyakorlatok sokkal könnyebben mennek.",
      },
      { h: "Mai feladat (1 perc)" },
      { p: "Ülj le kényelmesen, és állíts be egy egyperces időzítőt. Ne csinálj semmit, csak figyeld meg:" },
      {
        ul: [
          "Hogy érzi magát most a tested? Fáradt, feszült, nyugodt?",
          "Orron vagy szájon át veszed a levegőt?",
          "Hol érzed a légzés mozgását: a mellkasodban vagy a hasadban?",
        ],
      },
      { p: "Nincs jó vagy rossz válasz. Ha furcsa, hogy figyelni kezded, és ettől kicsit megváltozik a légzésed, az teljesen természetes." },
      { p: "Ha van kedved, írd meg válaszlevélben, mit vettél észre. Minden levelet elolvasok, és nekem is segít, ha tudom, honnan indulsz." },
      { p: "Holnap jelentkezem.\nBálint" },
      {
        small:
          "Ha bármelyik feladat közben szédülsz vagy kellemetlenül érzed magad, hagyd abba, és lélegezz természetesen. A levelek nem helyettesítik az orvosi vizsgálatot és kezelést.",
      },
    ],
  },
  {
    subject: "Hol érzed a feszültséget?",
    preview: "A tested hamarabb jelez, mint ahogy észreveszed.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Amikor sok minden nyom egyszerre, a tested reagál, gyakran már azelőtt, hogy tudatosan észrevennéd. Összeszorul az állkapocs, felhúzódik a váll, megfeszül a has, vagy egy pillanatra visszatartod a levegőt.",
      },
      {
        p: "Az Upāya Társaságban az első leckében megnézzük, mi történik ilyenkor benned. Ahhoz, hogy ez a tudás a hétköznapokban is használható legyen, előbb meg kell tanulnod észrevenni a saját jelzéseidet. Ez a mai feladat.",
      },
      { h: "Mai feladat (3 × 30 másodperc)" },
      { p: "Ma háromszor állj meg egy pillanatra: reggel, napközben és este. Mindegyik alkalommal nézz végig a testeden:" },
      {
        ul: [
          "Az állkapcsod: össze van szorítva?",
          "A vállad: fent van a füled felé, vagy lazán lent?",
          "A hasad: be van húzva, feszes?",
          "A légzésed: folyamatos, vagy néha visszatartod?",
        ],
      },
      { p: "Ne javíts ki semmit, csak vedd észre. Ha valahol feszültséget találsz, az nem hiba. Egy jelzés, amit most már látsz." },
      { p: "Írd meg válaszlevélben, hol találtad a legtöbb feszültséget. Minden levelet elolvasok." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Egy hely és egy időpont",
    preview: "A rendszeresség előbb jön, mint a gyakorlat.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A légzőgyakorlatok és a meditáció hatását nem egy-egy hosszú alkalom hozza, hanem a rendszeresség. Napi 10 perc többet ér, mint heti egy óra. A rendszerességhez pedig két dolog kell: egy állandó időpont és egy állandó hely.",
      },
      { h: "Az időpont" },
      {
        p: "Kösd egy szokáshoz, ami már most is minden nap megtörténik: reggel ébredés és a telefon előtt, ebédszünet után, vagy este fogmosás után. Válassz egyet, ami a te napodba illik.",
      },
      { h: "A hely" },
      {
        p: "Nem kell hozzá külön szoba. Elég egy sarok, egy szék vagy egy párna, ahol néhány percig nem zavarnak. Ha mindig ugyanott ülsz le, a tested idővel magától ráhangolódik.",
      },
      { h: "Mai feladat (5 perc)" },
      {
        ul: [
          "Döntsd el, mikor és hol fogsz gyakorolni.",
          "Ülj le ma ott, abban az időpontban, 2 percre. Nem kell csinálnod semmit.",
          "Holnap és holnapután is ülj le ugyanott, ugyanakkor.",
        ],
      },
      { p: "Ennyi. Most csak a helyet és az időt építjük fel, a tartalom később jön." },
      { p: "Írd meg válaszlevélben, mikor és hol fogsz gyakorolni. Ami le van írva, az nagyobb eséllyel meg is valósul." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Hogyan ülj, hogy ne a hátadra figyelj?",
    preview: "Egy kényelmes ülés fél siker.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A légzőgyakorlatok és a meditáció nagy része ülve történik. Ha az ülés kényelmetlen, a figyelmed a fájó térdeden és a hátadon lesz, nem a légzéseden. Ezért ma megkeressük a neked való ülést.",
      },
      { p: "Nem kell törökülés vagy lótuszülés. A szék teljesen jó." },
      { h: "Mire figyelj bármelyik ülésnél" },
      {
        ul: [
          "A gerinced legyen egyenes, de ne merev. Képzeld el, hogy a fejed búbját egy fonal finoman felfelé húzza.",
          "A vállad lazán lent, a kezed a combodon vagy az öledben.",
          "Az állkapcsod laza, a nyelved a szájpadlásodon pihen.",
          "Széken: a talpad a földön, a hátad ne dőljön a támlának, ha bírod. Ha nem, támaszd meg egy párnával.",
          "Párnán: a csípőd legyen magasabban, mint a térded. Ehhez gyakran két párna vagy egy összehajtott takaró kell.",
        ],
      },
      { h: "Mai feladat (3 × 2 perc)" },
      {
        p: "A gyakorlóhelyeden próbálj ki háromféle ülést, mindegyiket 2 percig: széken, párnán, és a falnak támaszkodva. Figyeld, melyikben tudsz a legkevesebb mocorgással, nyugodtan ülni. Az lesz a te ülésed.",
      },
      { p: "Melyik ülés lett a tiéd? Írd meg válaszlevélben." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Egyszerre egy dolog",
    preview: "Egy pohár víz, ami többet tanít, mint gondolnád.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A meditáció egyik alapja, hogy a figyelmedet egy dolgon tartsd. Ez elsőre egyszerűen hangzik, a gyakorlatban viszont legtöbbünk egész nap egyszerre több dolgot csinál: eszünk és közben a telefont nézzük, beszélgetünk és közben a teendőkön jár az eszünk.",
      },
      {
        p: "Mielőtt csendben ülve próbálnád, érdemes a hétköznapokban kipróbálni. Itt könnyebb, mert van mire figyelni.",
      },
      { h: "Mai feladat (2 perc)" },
      { p: "Válassz egy apró, mindennapi tevékenységet: egy pohár víz vagy tea megivását, a kézmosást, vagy a fogmosást. Ma ezt csináld úgy, hogy közben csak ezt csinálod:" },
      {
        ul: [
          "Nincs telefon, nincs zene, nincs más teendő.",
          "Figyeld a hőmérsékletet, az ízt, az érintést, a mozdulatokat.",
          "Ha azon kapod magad, hogy máshol jár az eszed, vedd észre, és térj vissza.",
        ],
      },
      {
        p: "A figyelmed el fog kalandozni, mindenkié elkalandozik. Nem az a cél, hogy ez ne történjen meg. A gyakorlás az a pillanat, amikor észreveszed, és visszatérsz.",
      },
      { p: "Írd meg válaszlevélben, melyik tevékenységet választottad, és mit vettél észre közben." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Hogyan mozdul a tested, amikor lélegzel?",
    preview: "Tedd a kezed a hasadra, és csak figyelj.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Az Upāya Társaságban a légzőgyakorlatok azzal indulnak, hogy tudatosan irányítod, hová érkezzen a levegő. Ehhez előbb érezned kell, hogyan mozdul most a tested, amikor lélegzel. Ma ezt térképezzük fel, változtatás nélkül.",
      },
      { h: "Mai feladat (5 perc, fekve)" },
      { p: "Feküdj le a hátadra, a térdeidet hajlítsd be, a talpad legyen a földön. Lélegezz természetesen, és tedd a kezed egymás után három helyre, mindegyikre nagyjából egy percre:" },
      {
        ol: [
          "A hasadra, a köldököd fölé. Mozdul belégzéskor?",
          "A bordáid két oldalára. Tágulnak oldalra?",
          "A mellkasod felső részére, a kulcscsontod alá. Emelkedik?",
        ],
      },
      {
        p: "Ne akarj semmit elérni. Lehet, hogy az egyik helyen sokat érzel, a másikon szinte semmit. Ez pont az az információ, amit keresünk.",
      },
      { p: "Ha van kedved, a végén maradj még egy percig, a kezed nélkül, és figyeld az egész tested mozgását." },
      { p: "Írd meg válaszlevélben, hol érezted a legtöbb mozgást, és hol a legkevesebbet." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Ülj egy kicsit tovább",
    preview: "Mit kezdj a viszketéssel, a nyugtalansággal és az álmossággal?",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Az Upāya Társaságban a vezetett meditációk 15 és 30 percesek. Ez elsőre soknak tűnhet, ezért most fokozatosan meghosszabbítjuk az ülésedet. Ha néhány percig nyugodtan el tudsz ülni, a hosszabb alkalmak is menni fognak.",
      },
      { h: "Ami biztosan előjön" },
      {
        ul: [
          "Viszketés, zsibbadás: először csak figyeld meg. Ha nem múlik, lassan, tudatosan mozdulj, aztán ülj vissza.",
          "Nyugtalanság, unalom: teljesen természetes. Vedd észre, nevezd meg magadban („nyugtalanság”), és maradj.",
          "Álmosság: egyenesítsd ki a hátad, nyisd ki kicsit a szemed, és nézz a földre magad elé.",
        ],
      },
      { p: "Egyik sem jelenti azt, hogy rosszul csinálod. Ezek a gyakorlás részei." },
      { h: "Mai feladat (5 perc)" },
      {
        p: "Ülj le a gyakorlóhelyeden, a saját ülésedben. Állíts be 5 percet, egy halk hanggal. Csukd be a szemed, és figyeld a tested, a hangokat körülötted és a légzésed, ahogy magától jön. Holnap próbáld meg 7 perccel, holnapután 10 perccel.",
      },
      { p: "Írd meg válaszlevélben, meddig jutottál, és mi jött elő közben. Ha valamin elakadtál, abban is szívesen segítek." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Felkészültél. Hogyan tovább?",
    preview: "Két hét után arról, mire építhetsz most.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Két hete kaptad az első levelet. Nézzük, mi minden van már meg:" },
      {
        ul: [
          "észreveszed, hol jelenik meg a feszültség a testedben;",
          "van egy helyed és egy időpontod a gyakorláshoz;",
          "megtaláltad a neked kényelmes ülést;",
          "tudod, milyen egyetlen dologra figyelni, és visszatérni, ha elkalandozol;",
          "érzed, hogyan mozdul a tested, amikor lélegzel;",
          "és el tudsz ülni néhány percig nyugodtan.",
        ],
      },
      { p: "Ha nem sikerült minden nap, semmi baj. Ez minden kezdőnél így van. A helyed és az időpontod ott vár, ahol abbahagytad." },
      { h: "Egy utolsó megfigyelés" },
      {
        p: "Nézz rá a napodra: mikor fekszel le, mikor kelsz, mennyit mozogsz, és mennyi időt töltesz képernyő előtt. Csak figyeld meg, ne változtass rajta. A nyugalmat a gyakorláson kívül ezek tartják meg, és később visszatérünk rájuk.",
      },
      { h: "Hogyan tovább?" },
      {
        p: "Ezekre az alapokra épül az Upāya Társaság első szakasza, a Jelenlét. Ez egy online közösség a Skoolon, ahol ősi jógikus légző- és meditációs gyakorlatokat tanítok modern, tudományos magyarázattal. Az első héten megérted, mi történik benned stressz alatt, és megtanulod az első légzőgyakorlatokat és egy alapmeditációt, vezetett hanganyagokkal.",
      },
      { p: "Mellette heti élő közös meditáció, biztonságos lótuszülés mesterkurzus, havi kérdezz-felelek, és egy közösség, ahol a tagok a saját tapasztalataikat osztják meg egymással." },
      { p: "A Skool-tagság 7 napig díjmentesen kipróbálható, és bármikor lemondható." },
      { button: { label: "Kipróbálom a Skool-tagságot 7 napig ingyen", href: skool } },
      {
        p: "Ha most még nem érzed időszerűnek, az is rendben van. Amit ebben a két hétben felépítettél, az így is a tiéd. Írd meg válaszlevélben, hogyan telt ez a két hét, és ha kérdésed van, azt is. Minden levelet elolvasok.",
      },
      { p: "Bálint" },
    ],
  },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Egy levél HTML- és szövegváltozata, a leiratkozó linkkel a láblécben. */
export function renderIntroLetter(step: number, firstName: string, unsubscribeUrl: string) {
  const letter = INTRO_LETTERS[step - 1];
  if (!letter) throw new Error(`Nincs ${step}. levél.`);
  const fill = (s: string) => s.replace(/\{név\}/g, firstName);
  const font = "font-family:Georgia,serif;font-size:17px;line-height:1.65;color:#1f2421";
  const html: string[] = [];
  const text: string[] = [];
  for (const b of letter.blocks) {
    if ("p" in b) {
      html.push(`<p style="margin:0 0 16px">${esc(fill(b.p)).replace(/\n/g, "<br>")}</p>`);
      text.push(fill(b.p));
    } else if ("h" in b) {
      html.push(`<p style="margin:24px 0 8px;font-weight:bold;color:#1c2520">${esc(b.h)}</p>`);
      text.push(b.h.toUpperCase());
    } else if ("ul" in b || "ol" in b) {
      const items = "ul" in b ? b.ul : b.ol;
      const tag = "ul" in b ? "ul" : "ol";
      html.push(`<${tag} style="margin:0 0 16px;padding-left:22px">${items.map((i) => `<li style="margin:0 0 6px">${esc(fill(i))}</li>`).join("")}</${tag}>`);
      text.push(items.map((i, n) => `${"ul" in b ? "•" : `${n + 1}.`} ${fill(i)}`).join("\n"));
    } else if ("small" in b) {
      html.push(`<p style="margin:24px 0 0;font-size:13px;color:#4d544f">${esc(b.small)}</p>`);
      text.push(b.small);
    } else if ("button" in b) {
      html.push(
        `<p style="margin:24px 0"><a href="${esc(b.button.href)}" style="background:#1c2520;color:#faf9f6;padding:12px 20px;border-radius:6px;text-decoration:none;font-family:Arial,sans-serif;font-size:15px">${esc(b.button.label)}</a></p>`,
      );
      text.push(`${b.button.label}: ${b.button.href}`);
    }
  }
  // Minden levél utolsó sora: meghívás az Upāya Társaságba, a 7 napos próbaidővel.
  const joinLead = "Ha szeretnél továbblépni, csatlakozz az Upāya Társasághoz: a Skool-tagság 7 napig ingyenesen kipróbálható.";
  const joinLabel = "Kipróbálom a Skool-tagságot 7 napig ingyen";
  html.push(
    `<p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #e4e0d6;font-size:15px">${esc(joinLead)} <a href="${esc(skool)}" style="color:#1c2520;font-weight:bold">${esc(joinLabel)}</a></p>`,
  );
  text.push(`${joinLead}\n${joinLabel}: ${skool}`);
  const footerText = `Ezt a levelet azért kapod, mert feliratkoztál az ingyenes, 7 napos bevezetőre (${step}/8. levél).`;
  const body = `<div style="display:none;max-height:0;overflow:hidden">${esc(letter.preview)}</div>
<div style="background:#faf9f6;padding:32px 20px"><div style="max-width:600px;margin:0 auto;${font}">
${html.join("\n")}
<p style="margin:32px 0 0;color:#4d544f;font-size:13px">Kardos Bálint · akardosbalint.hu</p>
<p style="margin:12px 0 0;color:#4d544f;font-size:12px">${esc(footerText)} <a href="${esc(unsubscribeUrl)}" style="color:#4d544f">Leiratkozás</a></p>
</div></div>`;
  const plain = [...text, "", "Kardos Bálint · akardosbalint.hu", `${footerText} Leiratkozás: ${unsubscribeUrl}`].join("\n\n");
  return { subject: letter.subject, html: body, text: plain };
}
