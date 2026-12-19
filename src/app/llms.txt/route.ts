import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { RESEARCH } from "@/data/research";
import { GLOSSARY } from "@/data/glossary";
import { MYTHS } from "@/data/myths";
import { CLASSIC_TEXTS } from "@/data/texts";
import { COMMUNITY } from "@/lib/community";
import { resolvedSiteUrl } from "@/lib/site";

/**
 * /llms.txt (audit, 2026. december 14.): rövid, gépileg olvasható leírás a nyelvi modelleknek és AI-keresőknek arról,
 * mi ez a weboldal, és mely oldalak a kanonikus források. Buildkor készül, a darabszámok az adatból jönnek.
 */
export const dynamic = "force-static";

export function GET() {
  const base = resolvedSiteUrl().replace(/\/$/, "");
  const u = (path: string) => `${base}${path}`;
  const body = `# Kardos Bálint · ${COMMUNITY.name}

> Kardos Bálint jógaoktató (RYT-500, [Rudra YogPeeth Yoga Ashram, Rishikesh](https://www.rudrayogpeeth.org)) és életmódorvoslás-alapú életmód-tanácsadó ([LifestylePro Academy](https://lifestylepro.hu)). Ősi jógikus légző- és meditációs gyakorlatokat tanít modern tudományos alapon: élő eseményeken Budapesten, online pedig az ${COMMUNITY.name}ban. A weboldalon magyar nyelvű, forrásolt, ingyenes Tudástár is van.

Teljes, szöveges összefoglaló (bemutatkozás, élő alkalmak, a Tudástár minden adatlapja egy mondatban): ${u("/llms-full.txt")}

A Tudástár ismeretterjesztő: nem orvosi tanács, gyógyulást nem ígér, és nem ad lépésről lépésre vezetett gyakorlást. Minden adatlapon ellenjavallatok és óvatossági jelölések állnak; a források és a bizonyítékszintek leírása a Módszertan oldalon van.

## Gyűjtemények

- [Az Ászanák Gyűjteménye](${u("/asanak")}): ${ASANAS.length} jógapóz anatómiával, hatásokkal, kutatási háttérrel és ellenjavallatokkal
- [A Légzéstechnikák Gyűjteménye](${u("/legzestechnikak")}): ${BREATHWORKS.length} légzéstechnika ritmussal, élettani magyarázattal és ellenjavallatokkal
- [A Meditációk Gyűjteménye](${u("/meditaciok")}): ${MEDITATIONS.length} meditáció a világ hagyományaiból, eredettel, módszerrel és hatásokkal
- [A Mantrák Gyűjteménye](${u("/mantrak")}): ${MANTRAS.length} nyílt mantra szöveggel, kiejtéssel és jelentéssel
- [Kutatástár](${u("/kutatastar")}): ${RESEARCH.length} tudományos forrás rövid összefoglalóval
- [Bizonyítéktérkép](${u("/tudastar/bizonyitekterkep")}): mire hat a meditáció, a jóga és a légzés a kutatások szerint
- [Fogalomtár](${u("/fogalomtar")}): ${GLOSSARY.length} tudományos és hagyományos fogalom
- [Tévhitek](${u("/tevhitek")}): ${MYTHS.length} gyakori állítás a kutatások tükrében
- [Klasszikus szövegek](${u("/klasszikus-szovegek")}): ${CLASSIC_TEXTS.length} forrásszöveg a jóga, a buddhizmus és a taoizmus hagyományából
- [Az életmódorvoslás hat pillére](${u("/eletmodorvoslas")}): táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok, a káros szerek kerülése
- [Módszertan](${u("/tudastar/modszertan")}): források, bizonyítékszintek, óvatossági jelölések, biztonsági elvek
- [Mikor kérj segítséget?](${u("/tudastar/segitseg")}): a meditáció nehézségei és lelki elsősegély

## Ingyenes eszközök

- [Életmód-térkép](${u("/eletmod-terkep")}): háromperces önfelmérés az életmódorvoslás hat pillére mentén
- [Ászana-gyakorlástervező](${u("/asanak/tervezo")}): egyéni ászanasorozat nyolc kérdés alapján
- [A Jelenlét Alapjai](${u("/ingyenes")}): ingyenes, 14 napos levélsorozat a légzés és a meditáció alapjairól

## Élő alkalmak és program

- [Az út négy lépésben](${u("/ut")}): az ingyenes alapoktól a rendszeres gyakorlásig
- [Élő események Budapesten](${u("/elo-esemenyek")}): egynapos Tréning (Bevezetés a Jelenlétbe) és havi Meditációs Est
- [${COMMUNITY.program}](${u("/upaya-tarsasag")}): online program az ${COMMUNITY.name}ban, három modulban (Jelenlét, Tudatosság, Szabadság)
- [Blog](${u("/blog")}): cikkek a légzésről, a meditációról és a stresszről
- [Rólam](${u("/rolam")}): Kardos Bálint végzettségei és szakmai háttere
- [Kapcsolatfelvétel](${u("/kapcsolat")}): üzenet Kardos Bálintnak űrlapon vagy e-mailben
- [Sajtó és együttműködés](${u("/sajto")}): bemutatkozás, fotók, témák újságíróknak, a Tudástár hivatkozási módja
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
