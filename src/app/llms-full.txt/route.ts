import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { RESEARCH } from "@/data/research";
import { RESEARCH_SUBJECTS } from "@/data/research/subjects";
import { GLOSSARY } from "@/data/glossary";
import { MYTHS } from "@/data/myths";
import { CLASSIC_TEXTS } from "@/data/texts";
import { LIFESTYLE_PILLARS, LIFESTYLE_TOPICS, pillarById } from "@/data/lifestyle";
import { LONG_BIO } from "@/lib/bio";
import { COMMUNITY, formatUsd, MEMBERSHIPS } from "@/lib/community";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { formatHuf, resolvedSiteUrl } from "@/lib/site";
import { TRAINING_PRACTICES, TRAINING_PRICE_HUF, TRAINING_SCHEDULE } from "@/lib/training-path";
import { VENUES } from "@/lib/venues";

/**
 * /llms-full.txt (audit, 5. kör): a weboldal tömör, teljes szöveges összefoglalója a nyelvi modelleknek és AI-keresőknek.
 * Az /llms.txt linklistájához képest itt a bemutatkozás, az élő alkalmak és a Tudástár összes adatlapja is szerepel
 * egy-egy mondattal és kanonikus címmel. Buildkor készül, minden adat a forrásfájlokból jön.
 */
export const dynamic = "force-static";

const oneLine = (t: string) => t.replace(/\s+/g, " ").trim();

export function GET() {
  const base = resolvedSiteUrl().replace(/\/$/, "");
  const u = (path: string) => `${base}${path}`;
  const venue = VENUES[0];
  const list = (items: { name: string; href: string; text: string }[]) =>
    items.map((i) => `- [${oneLine(i.name)}](${u(i.href)}): ${oneLine(i.text)}`).join("\n");

  const body = `# Kardos Bálint · ${COMMUNITY.name}

> Kardos Bálint jógaoktató (RYT-500, [Rudra YogPeeth Yoga Ashram, Rishikesh](https://www.rudrayogpeeth.org)) és életmódorvoslás-alapú életmód-tanácsadó ([LifestylePro Academy](https://lifestylepro.hu)). Ősi jógikus légző- és meditációs gyakorlatokat tanít modern tudományos alapon: élő eseményeken Budapesten, online pedig az ${COMMUNITY.name}ban. Rövid linklista: ${u("/llms.txt")}

Fontos: a weboldal tartalma ismeretterjesztő és oktatási célú. Nem orvosi tanács, gyógyulást nem ígér, és nem helyettesíti az orvosi vagy pszichológiai kezelést. Kardos Bálint nem orvos. A Tudástár adatlapjai nem adnak lépésről lépésre vezetett gyakorlást; minden adatlapon ellenjavallatok és óvatossági jelölések állnak. Lelki krízisben: Lelki Elsősegély Telefonszolgálat 116-123, életveszélyben 112.

## Bemutatkozás

${LONG_BIO.join("\n\n")}

Részletesen: ${u("/rolam")}

## Élő események Budapesten

Helyszín: ${venue.name}, ${venue.postalCode} ${venue.locality}, ${venue.streetAddress} Időpontok és jelentkezés: ${u("/elo-esemenyek")}

### Bevezetés a Jelenlétbe (egynapos Tréning)

Egynapos élő Tréning kezdőknek, ${TRAINING_SCHEDULE}, legfeljebb 15 fővel. Részvételi díj: ${formatHuf(TRAINING_PRICE_HUF)}/fő, bankkártyával a weboldalon. Elégedettségi garancia: aki nem elégedett, a Tréning végén jelzi, és kérdés nélkül visszakapja a teljes részvételi díjat.

A nap tartalma:
${TRAINING_PRACTICES.map((p) => `- ${p.title}: ${oneLine(p.text)}`).join("\n")}

### Meditációs Est

Havonta egy este közös gyakorlás kis csoportban, minden alkalommal más témával és más meditációval. Részvételi díj: ${formatHuf(OPEN_EVENING_PRICE_HUF)}/fő.

## ${COMMUNITY.name} (online, rendszeres gyakorlás)

Az ${COMMUNITY.name} online közösség a Skoolon. A fő program neve ${COMMUNITY.program}: három modul (Jelenlét, Tudatosság, Szabadság), mindegyikhez videós tananyag és 8+1 hetes integrációs program. Belépéskor a Jelenlét modul nyitott, a további modulok közösségi aktivitással nyílnak meg. Részletek: ${u("/upaya-tarsasag")}

${MEMBERSHIPS.map((m) => `- ${m.name}: ${formatUsd(m.monthlyUsd)}/hó vagy ${formatUsd(m.yearlyUsd)}/év. ${m.items.join("; ").replace("a saját reggeli és esti rutinom", "Kardos Bálint saját reggeli és esti rutinja")}.`).join("\n")}

## Az út négy lépésben

0. Ingyenes alapok: a Tudástár és A Jelenlét Alapjai, egy 14 napos ingyenes levélsorozat (${u("/ingyenes")}).
1. Meditációs Est: személyes ismerkedés, bármikor visszatérhetsz.
2. Bevezetés a Jelenlétbe Tréning: egy nap alatt gyorsan használható eszközök a későbbi gyakorláshoz.
3. ${COMMUNITY.name}: rendszeres, hétről hétre haladó gyakorlás online.

Minden lépés választható, és bármelyikből át lehet lépni a rendszeres gyakorlásba. Részletek: ${u("/ut")}

## Ingyenes eszközök

- [Életmód-térkép](${u("/eletmod-terkep")}): háromperces önfelmérés az életmódorvoslás hat pillére mentén, azonnali eredménnyel
- [Ászana-gyakorlástervező](${u("/asanak/tervezo")}): egyéni ászanasorozat nyolc kérdés alapján; várandósságnál, porckorongsérvnél és friss műtét után nem készít tervet
- [Napi összeállítás](${u("/tudastar/napi-osszeallitas")}): kezdőknek való, alap óvatosságú adatlapok egy napra
- [Mikor kérj segítséget?](${u("/tudastar/segitseg")}): a meditáció nehézségei és lelki elsősegély

## Az Ászanák Gyűjteménye (${ASANAS.length} adatlap)

${list(ASANAS.map((a) => ({ name: a.name, href: `/asanak/${a.slug}`, text: a.summary })))}

## A Légzéstechnikák Gyűjteménye (${BREATHWORKS.length} adatlap)

${list(BREATHWORKS.map((b) => ({ name: b.name, href: `/legzestechnikak/${b.slug}`, text: b.summary })))}

## A Meditációk Gyűjteménye (${MEDITATIONS.length} adatlap)

${list(MEDITATIONS.map((m) => ({ name: m.name, href: `/meditaciok/${m.slug}`, text: m.summary })))}

## A Mantrák Gyűjteménye (${MANTRAS.length} nyílt mantra)

${list(MANTRAS.map((m) => ({ name: m.name, href: `/mantrak/${m.slug}`, text: m.summary })))}

## Az életmódorvoslás hat pillére

${list(LIFESTYLE_PILLARS.map((p) => ({ name: p.name, href: `/eletmodorvoslas/${p.slug}`, text: p.tagline })))}

${list(LIFESTYLE_TOPICS.map((t) => ({ name: t.title, href: `/eletmodorvoslas/${pillarById(t.pillar).slug}/${t.slug}`, text: t.short })))}

## Tévhitek (${MYTHS.length})

${list(MYTHS.map((m) => ({ name: m.claim, href: `/tevhitek/${m.slug}`, text: m.short })))}

## Klasszikus szövegek (${CLASSIC_TEXTS.length})

${list(CLASSIC_TEXTS.map((t) => ({ name: t.title, href: `/klasszikus-szovegek/${t.slug}`, text: t.summary })))}

## Fogalomtár (${GLOSSARY.length} fogalom)

${list(GLOSSARY.map((g) => ({ name: g.term, href: `/fogalomtar/${g.slug}`, text: g.short })))}

## Kutatástár (${RESEARCH.length} forrás)

${list(RESEARCH.map((r) => ({ name: `${RESEARCH_SUBJECTS[r.slug] ?? r.title}: ${r.authors} (${r.year})`, href: `/kutatastar/${r.slug}`, text: r.finding })))}

## Módszertan és kapcsolat

- [Módszertan](${u("/tudastar/modszertan")}): források, bizonyítékszintek, óvatossági jelölések, biztonsági elvek, javítási kérés
- [Sajtó és együttműködés](${u("/sajto")}): a Tudástár szabadon linkelhető; rövid idézet forrásmegjelöléssel átvehető, hosszabb átvétel előtt egyeztetés
- [Kapcsolatfelvétel](${u("/kapcsolat")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
