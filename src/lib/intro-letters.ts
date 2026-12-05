import "server-only";
import { COMMUNITY } from "@/lib/community";

/**
 * „A nyugalom alapjai”: az ingyenes, 14 napos e-mailes bevezető 8 levele (2026. december 5.).
 * Ütemezés: 1. levél a megerősítéskor, utána kétnaponta (2., 4., 6., 8., 10., 12., 14. nap).
 * A nyilvános felületekhez hasonlóan gyakorlatnév nem szerepel bennük; a Skool-tananyag alapjait készítik elő.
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
    preview: "Az első feladatod: semmin ne változtass.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Örülök, hogy itt vagy. A nevem Kardos Bálint. Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok." },
      {
        p: "A következő 14 napban 8 rövid levelet küldök. Mindegyikben egy alapot mutatok meg arról, hogyan hat a légzés a testedre és a figyelmedre, és mindegyikhez tartozik egy egyszerű gyakorlat. Nem kell hozzá semmilyen eszköz vagy előképzettség, és egyik gyakorlat sem tart tovább néhány percnél.",
      },
      {
        p: "A légzés különleges: magától működik, mégis bármikor irányíthatod. Ezért rajta keresztül közvetlenül hatni tudsz arra, hogy a tested feszült vagy nyugodt állapotban van.",
      },
      { p: "De mielőtt bármin változtatnánk, ismerd meg, hogyan lélegzel most." },
      { h: "Mai feladat (1 perc)" },
      { p: "Ülj le kényelmesen, és állíts be egy egyperces időzítőt. Ne változtass semmin, csak figyeld meg:" },
      {
        ul: [
          "Orron vagy szájon át veszed a levegőt?",
          "Hol érzed a mozgást: a mellkasodban vagy a hasadban?",
          "Hány légvételt számolsz egy perc alatt? (Egy belégzés és egy kilégzés együtt egy.)",
        ],
      },
      { p: "Írd fel a számot. A 7. levélben még szükségünk lesz rá." },
      { p: "Ha furcsa, hogy figyelni kezded, és ettől kicsit megváltozik a légzésed, az teljesen természetes. Mindenkinél így van." },
      { p: "Holnapután jelentkezem.\nBálint" },
      {
        small:
          "Ha bármelyik gyakorlat közben szédülsz vagy kellemetlenül érzed magad, térj vissza a természetes légzésedhez. A levelek nem helyettesítik az orvosi vizsgálatot és kezelést.",
      },
    ],
  },
  {
    subject: "Miért vagy fáradt, akkor is, ha aludtál?",
    preview: "A testedben van egy gázpedál és egy fék.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az idegrendszerednek van egy része, amely a tudtod nélkül irányítja a szívverésedet, az emésztésedet és a légzésedet. Ennek két ága van." },
      {
        p: "Az egyik olyan, mint egy gázpedál. Veszély vagy nyomás esetén felpörget: gyorsabb lesz a szívverés, megfeszülnek az izmok, a figyelem beszűkül. Ez hasznos, ha gyorsan kell cselekedned.",
      },
      { p: "A másik olyan, mint egy fék. Ez lassít, és helyreállít: ilyenkor pihensz, emésztesz, regenerálódsz." },
      {
        p: "A gond akkor kezdődik, ha a gázpedál beragad. Határidők, értesítések, családi teendők, a megfelelés mindenkinek. A tested ezeket is nyomásként éli meg, és egész nap félgázon pörög. Este ledőlsz, de a fejed még jár. Reggel fáradtan ébredsz.",
      },
      {
        p: "A jó hír: a légzés az egyik legegyszerűbb út a fékhez. Ha lassabban, nyugodtabban lélegzel, a tested ezt jelzésként érzékeli, hogy most biztonságban van.",
      },
      { h: "Mai feladat (3 × 3 légvétel)" },
      {
        p: "Ma háromszor állj meg egy pillanatra: reggel, napközben és este. Mindegyik alkalommal vegyél 3 lassú, nyugodt levegőt, és közben csak figyeld, ahogy a levegő be- és kiáramlik.",
      },
      { p: "Ennyi. Nem a hossza számít, hanem az, hogy a nap közben is eszedbe jusson." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Az orrod többet tud, mint gondolnád",
    preview: "Egy apró váltás, ami minden további gyakorlat alapja.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az első levélben megfigyelted, hogy orron vagy szájon át lélegzel. Ma ennek nézünk utána." },
      {
        p: "Az orrod nem egyszerű nyílás. Szűri, felmelegíti és párásítja a beáramló levegőt, mielőtt a tüdődbe ér. Az orrüregben ráadásul nitrogén-monoxid is termelődik, amely segíti, hogy a tüdő jobban hasznosítsa az oxigént.",
      },
      { p: "Az orrlégzés természetesen lassabb és egyenletesebb, mint a szájlégzés. A gyors, szájon át vett, kapkodó légvétel inkább a gázpedálhoz tartozik." },
      { p: "A jógikus légzőgyakorlatok szinte mindegyike orron át történik. Ezért ez lesz minden további lépés alapja." },
      { h: "Mai feladat (egész nap, pár másodperc)" },
      {
        p: "Napközben néhányszor ellenőrizd: orron át veszed a levegőt? Ha szájon át, csukd be finoman a szádat, és válts orrlégzésre. Érdemes egy emlékeztetőt beállítani a telefonodon, vagy egy kis cetlit tenni a monitorodra.",
      },
      { p: "Ha az orrod gyakran eldugult, és emiatt nehéz orron át lélegezned, érdemes megmutatni egy fül-orr-gégésznek." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "A fő légzőizmod, amiről talán nem is tudsz",
    preview: "Tedd a kezed a hasadra.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A légzés munkájának nagy részét nyugalomban egy kupola alakú izom végzi a tüdőd alatt: a rekeszizom. Belégzéskor lefelé húzódik, ilyenkor a hasad finoman előre mozdul. Kilégzéskor visszaemelkedik.",
      },
      {
        p: "Sokan, főleg tartós feszültség alatt, inkább a mellkasukkal és a vállukkal lélegeznek. Ez gyorsabb, felületesebb légzés, és a testnek ez inkább a készenléti állapotot jelzi.",
      },
      {
        p: "Ha visszatanulod a rekeszizmos légzést, a légvételeid maguktól mélyebbek és lassabbak lesznek. Ez lesz az alapja egy teljesebb, háromfázisú légzésnek, amelyet később az Upāya Társaságban tanítok.",
      },
      { h: "Mai feladat (3 perc, fekve)" },
      { p: "Feküdj le a hátadra, a térdeidet hajlítsd be. Az egyik kezed a mellkasodon legyen, a másik a köldököd fölött." },
      {
        ul: [
          "Lélegezz orron át, nyugodtan.",
          "Figyeld, melyik kezed mozdul jobban.",
          "Próbáld úgy, hogy belégzéskor a hasadon lévő kezed emelkedjen, a mellkasodon lévő pedig alig mozduljon.",
        ],
      },
      {
        p: "Ne erőltesd és ne told ki a hasad. Csak engedd, hogy a levegő lejjebb érkezzen. Ha elsőre nem megy, az teljesen rendben van: ez egy rég elfelejtett mozdulat, és pár nap alatt visszajön.",
      },
      { p: "Bálint" },
    ],
  },
  {
    subject: "A kilégzés a fék",
    preview: "Egy egyszerű arány, amit bárhol használhatsz.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Ma megmutatom a legegyszerűbb módját annak, hogyan lépj a fékre." },
      {
        p: "Belégzéskor a szívverésed kissé gyorsul, kilégzéskor kissé lassul. Ez a természetes ritmusod része. Ha a kilégzésed hosszabb, mint a belégzésed, a lassító szakasz kerül túlsúlyba, és a tested a megnyugvás felé billen.",
      },
      {
        p: "Egy 2023-as Stanford-vizsgálatban a résztvevők egy hónapon át napi 5 percig végeztek olyan légzőgyakorlatot, amelyben a kilégzés hosszabb volt a belégzésnél. Javult a hangulatuk, és csökkent a nyugalmi légzésszámuk. Nem csodaszer, de jól mutatja, hogy néhány perc rendszeres gyakorlás is számít.",
      },
      { h: "Mai feladat (3 perc)" },
      { p: "Ülj le egyenes háttal, és lélegezz orron át, a rekeszizmoddal, ahogy az előző levélben gyakoroltad." },
      {
        ul: [
          "Belégzés: számolj magadban 4-ig.",
          "Kilégzés: számolj magadban 6-ig, lassan, egyenletesen.",
          "Ismételd 3 percen át.",
        ],
      },
      { p: "Ha a 6 túl hosszú, kezdj 3 be, 5 ki aránnyal. A lényeg, hogy a kilégzés legyen hosszabb, és közben ne kapkodj levegő után." },
      { p: "Ezt bármikor használhatod: egy nehéz beszélgetés előtt, dugóban, vagy este, ha nem jön az álom." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Amikor elkalandozik a figyelmed",
    preview: "Az elkalandozás nem kudarc. Ez maga a gyakorlás.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Eddig a légzésed irányításáról volt szó. Ma kipróbálod az ellenkezőjét: semmit nem irányítasz, csak figyelsz." },
      {
        p: "Amikor nem foglalkozol semmi konkréttal, az agyadban bekapcsol egy hálózat, amely a múlton rágódik és a jövőt tervezi. Ez a túlgondolás. A légzés egyszerű megfigyelése az egyik legrégebbi módja annak, hogy ezt a hálózatot lecsendesítsd. Az Upāya Társaság első szakaszának központi gyakorlata is erre épül.",
      },
      {
        p: "Fontos tudnod: a figyelmed el fog kalandozni. Mindenkié elkalandozik, a több évtizede gyakorló meditálóké is. Nem az a cél, hogy ez ne történjen meg. A gyakorlás az a pillanat, amikor észreveszed, és visszatérsz.",
      },
      { h: "Mai feladat (3 perc)" },
      { p: "Ülj le kényelmesen, egyenes háttal, és csukd be a szemed." },
      {
        ul: [
          "Ne változtass a légzéseden.",
          "Figyeld, ahogy a levegő az orrodon be- és kiáramlik. Belégzéskor kicsit hűvösebb, kilégzéskor kicsit melegebb.",
          "Ha egy gondolat elvisz, vedd észre, és barátságosan térj vissza a légzéshez.",
        ],
      },
      { p: "Ha 3 perc alatt huszonötször kalandoztál el, akkor huszonötször gyakoroltad a visszatérést. Ez jó edzés." },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Napi 10 perc, ami összeáll",
    preview: "És emlékszel még az első számra?",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Az elmúlt napokban 6 alapot tanultál meg: megfigyelni a légzésed, megérteni a gázpedált és a féket, orron át és a rekeszizmoddal lélegezni, hosszabbra nyújtani a kilégzést, és csendben figyelni. Ma ezekből egy napi rutin lesz.",
      },
      { p: "A változást nem egy-egy hosszú alkalom hozza, hanem a rendszeresség. Napi 10 perc többet ér, mint heti egy óra." },
      { h: "A napi 10 perced" },
      {
        ol: [
          "1 perc: ülj le, és figyeld meg a légzésed úgy, ahogy van.",
          "3 perc: rekeszizmos orrlégzés, a hasadon lévő kézzel.",
          "3 perc: hosszabb kilégzés, 4 be, 6 ki.",
          "3 perc: csendes figyelem a légzésen, változtatás nélkül.",
        ],
      },
      { h: "Három tipp, hogy megmaradjon" },
      {
        ul: [
          "Mindig ugyanakkor. Kösd egy meglévő szokásodhoz: reggel ébredés után, vagy este fogmosás után.",
          "Kicsi kezdés. Ha egy nap csak 2 perced van, az is számít. A lényeg, hogy ne szakadjon meg.",
          "Ugyanott. Egy állandó hely segít, hogy a tested hamarabb ráhangolódjon.",
        ],
      },
      { h: "Mai feladat" },
      {
        p: "Az első levélben megszámoltad, hány levegőt veszel egy perc alatt. Számold meg most is, ugyanúgy, változtatás nélkül. Ha kevesebb lett, az a rendszeres gyakorlás egyik első, mérhető jele.",
      },
      { p: "Bálint" },
    ],
  },
  {
    subject: "Hogy megy? És hogyan tovább?",
    preview: "Két hét után őszintén arról, merre lehet továbbmenni.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Két hete kaptad az első levelet. Remélem, a légzésed azóta egy kicsit ismerősebb lett, és van legalább egy gyakorlat, amelyhez napközben is szívesen visszanyúlsz.",
      },
      { p: "Ha nem sikerült minden nap gyakorolnod, semmi baj. Ez minden kezdőnél így van. A rutin mindig ott vár, ahol abbahagytad." },
      {
        p: "Ha szeretnél továbbmenni, az alapok után az Upāya Társaságban folytatjuk. Ez egy online közösség a Skoolon, ahol ősi jógikus légző- és meditációs gyakorlatokat tanítok modern, tudományos magyarázattal.",
      },
      { p: "Az első szakaszban, ahol mindenki kezd, erre a 14 napra építünk:" },
      {
        ul: [
          "a rekeszizmos légzésből egy teljesebb, háromfázisú légzés lesz;",
          "a hosszabb kilégzésből néhány olyan rövid technika, amellyel pár légvétel alatt is meg tudsz nyugodni, például egy nehéz helyzet előtt;",
          "a csendes figyelemből egy elmélyültebb légzésfigyelő meditáció, 15 és 30 perces vezetett hanganyagokkal.",
        ],
      },
      { p: "Mellette heti élő közös gyakorlás, havi kérdezz-felelek, és egy közösség, ahol a tagok a saját tapasztalataikat osztják meg egymással." },
      { p: "A Skool-tagság 7 napig díjmentesen kipróbálható, és bármikor lemondható." },
      { button: { label: "Kipróbálom a Skool-tagságot 7 napig ingyen", href: skool } },
      {
        p: "Ha most még nem érzed időszerűnek, az is rendben van. A napi 10 perces rutinod így is a tiéd. Ha kérdésed van, válaszolj erre a levélre, minden levelet elolvasok.",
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
  const footerText = `Ezt a levelet azért kapod, mert feliratkoztál az ingyenes, 14 napos bevezetőre (${step}/8. levél).`;
  const body = `<div style="display:none;max-height:0;overflow:hidden">${esc(letter.preview)}</div>
<div style="background:#faf9f6;padding:32px 20px"><div style="max-width:600px;margin:0 auto;${font}">
${html.join("\n")}
<p style="margin:32px 0 0;color:#4d544f;font-size:13px">Kardos Bálint · akardosbalint.hu</p>
<p style="margin:12px 0 0;color:#4d544f;font-size:12px">${esc(footerText)} <a href="${esc(unsubscribeUrl)}" style="color:#4d544f">Leiratkozás</a></p>
</div></div>`;
  const plain = [...text, "", "Kardos Bálint · akardosbalint.hu", `${footerText} Leiratkozás: ${unsubscribeUrl}`].join("\n\n");
  return { subject: letter.subject, html: body, text: plain };
}
