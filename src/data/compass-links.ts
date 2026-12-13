import "server-only";
import { getAsana } from "@/data/asanas";
import { getBreathwork } from "@/data/breathwork";
import { getMeditation } from "@/data/meditations";
import type { PillarId } from "@/lib/lifestyle-compass";

/**
 * Az Életmód-térkép „kezdőcsomagja” (2026. december 10.): pillérenként néhány, kezdőnek is biztonságos adatlap
 * a gyűjteményekből (csak 1–2-es nehézségű, nem magas kockázatú tétel), és ahol illik, az előre kitöltött
 * ászana-gyakorlástervező. Kézzel válogatva; az indoklás rövid, és nem ígér többet, mint az adatlap.
 * Ellenőrzés: a slugok létezését a build közben a `compassLinks` dobja, ha egy hiányzik.
 */
type Ref =
  | { kind: "legzes" | "meditacio" | "aszana"; slug: string; why: string }
  | { kind: "tervezo"; query: string; title: string; why: string };

const REFS: Record<PillarId, Ref[]> = {
  taplalkozas: [
    { kind: "meditacio", slug: "tudatos-eves", why: "Lassabb, figyelmesebb étkezés, hogy észrevedd, mikor laktál jól. Evészavar esetén előbb az adatlap kizáró okait olvasd el." },
  ],
  mozgas: [
    { kind: "tervezo", query: "cel=2", title: "Ászana-gyakorlástervező", why: "Egyéni átmozgató sorozat a szintedhez és az idődhöz, az erő és a stabilitás céljával előre kitöltve." },
    { kind: "meditacio", slug: "baduanjin", why: "Nyolc lassú, kíméletes mozdulatsor; idősebb korban és kezdőként is jól végezhető." },
    { kind: "meditacio", slug: "erdofurdo", why: "Lassú, figyelmes séta a természetben: mozgás és pihenés egyszerre." },
  ],
  alvas: [
    { kind: "legzes", slug: "megnyujtott-kilegzes", why: "Lefekvés előtt néhány perc hosszabb kilégzés segíthet lecsendesedni." },
    { kind: "meditacio", slug: "joga-nidra", why: "Fekve végzett, vezetett mély pihenés, a jóga hagyományából." },
    { kind: "tervezo", query: "cel=5&napszak=2", title: "Ászana-gyakorlástervező", why: "Esti levezető sorozat csendesítő, talajon végzett helyzetekkel, előre kitöltve." },
  ],
  stressz: [
    { kind: "legzes", slug: "koherens-legzes", why: "Percenként nagyjából hat lassú légzés; a légzéstechnikák közül az egyik legjobban kutatott." },
    { kind: "legzes", slug: "fiziologias-sohaj", why: "Egy-két sóhaj feszült pillanatban, bárhol, észrevétlenül." },
    { kind: "meditacio", slug: "haromperces-legzoter", why: "Háromperces mini-meditáció napközbenre: megállás, a légzés, majd az egész test figyelése." },
    { kind: "meditacio", slug: "mbsr", why: "A legtöbbet kutatott nyolchetes meditációs program, a tudatos jelenlétre építve." },
  ],
  kapcsolatok: [
    { kind: "meditacio", slug: "metta", why: "A szerető kedvesség gyakorlata: jóindulat magunk és mások felé." },
    { kind: "meditacio", slug: "msc", why: "Az önegyüttérzés programja: hogyan bánj magaddal úgy, mint egy jó baráttal." },
    { kind: "meditacio", slug: "onegyutterzes-szunet", why: "Pár perces gyakorlat nehéz pillanatokra, a program legismertebb rövid eleme." },
  ],
  szerek: [
    { kind: "meditacio", slug: "rain", why: "Négy lépés egy erős késztetés vagy érzés megfigyeléséhez, mielőtt cselekednél." },
    { kind: "legzes", slug: "fiziologias-sohaj", why: "Ha a szer a feszültség levezetését szolgálja, ez egy gyors, egészségesebb megoldás." },
  ],
};

export type CompassLink = { href: string; title: string; kind: string; why: string };

const KIND_LABEL = { legzes: "Légzéstechnika", meditacio: "Meditáció", aszana: "Ászana", tervezo: "Ingyenes eszköz" } as const;

/** Egy hivatkozás feloldása adatlapcímre; a hiányzó vagy nem kezdőnek való tétel hibát dob. */
export function resolvePracticeRef(r: Ref, where = "compass-links"): CompassLink {
  if (r.kind === "tervezo") return { href: `/asanak/tervezo?${r.query}`, title: r.title, kind: KIND_LABEL.tervezo, why: r.why };
  const item = r.kind === "legzes" ? getBreathwork(r.slug) : r.kind === "meditacio" ? getMeditation(r.slug) : getAsana(r.slug);
  if (!item) throw new Error(`${where}: hiányzó adatlap: ${r.kind}/${r.slug}`);
  if (item.difficulty > 2 || item.contraindications.level === "magas") throw new Error(`${where}: nem kezdőnek való: ${r.slug}`);
  const base = r.kind === "legzes" ? "/legzestechnikak" : r.kind === "meditacio" ? "/meditaciok" : "/asanak";
  return { href: `${base}/${r.slug}`, title: item.name, kind: KIND_LABEL[r.kind], why: r.why };
}

/** A kezdőcsomag pillérenként, az adatlapok nevével és címével (a hiányzó vagy nem kezdőnek való tétel hibát dob). */
export function compassLinks(): Record<PillarId, CompassLink[]> {
  const out = {} as Record<PillarId, CompassLink[]>;
  for (const [pillar, refs] of Object.entries(REFS) as [PillarId, Ref[]][]) {
    out[pillar] = refs.map((r) => resolvePracticeRef(r));
  }
  return out;
}
