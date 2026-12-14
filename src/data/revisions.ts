/**
 * A Tudástár gyűjteményeinek utolsó tartalmi átdolgozása (a git-történetből, kézzel frissítve).
 * Tartalmi változásnál (új adatlap, javított adat, új forrás) írd át a dátumot; a puszta formai módosítás nem számít.
 */
export const REVISIONS: { prefix: string; name: string; href: string; date: string; first: string }[] = [
  { prefix: "Az Ászanák Gyűjteménye", name: "Az Ászanák Gyűjteménye", href: "/asanak", date: "2026-12-14", first: "2026-12-10" },
  { prefix: "A Légzéstechnikák Gyűjteménye", name: "A Légzéstechnikák Gyűjteménye", href: "/legzestechnikak", date: "2026-12-14", first: "2026-12-07" },
  { prefix: "A Meditációk Gyűjteménye", name: "A Meditációk Gyűjteménye", href: "/meditaciok", date: "2026-12-14", first: "2026-12-07" },
  { prefix: "A Mantrák Gyűjteménye", name: "A Mantrák Gyűjteménye", href: "/mantrak", date: "2026-12-14", first: "2026-12-07" },
  { prefix: "Kutatástár", name: "Kutatástár", href: "/kutatastar", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Fogalomtár", name: "Fogalomtár", href: "/fogalomtar", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Életmódorvoslás", name: "Az életmódorvoslás hat pillére", href: "/eletmodorvoslas", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Tévhitek", name: "Tévhitek", href: "/tevhitek", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "A gyakorlatok története", name: "A gyakorlatok története", href: "/tudastar/idovonal", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Klasszikus szövegek", name: "Klasszikus szövegek", href: "/klasszikus-szovegek", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Ülés és kellékek", name: "Ülés és kellékek", href: "/tudastar/ules", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Bizonyítéktérkép", name: "Bizonyítéktérkép", href: "/tudastar/bizonyitekterkep", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Mikor kérj segítséget?", name: "Mikor kérj segítséget?", href: "/tudastar/segitseg", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "A hagyományok kalauza", name: "A hagyományok kalauza", href: "/tudastar/hagyomanyok", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Ki kicsoda", name: "Ki kicsoda", href: "/tudastar/ki-kicsoda", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Magyarul olvasható könyvek", name: "Magyarul olvasható könyvek", href: "/tudastar/olvasolista", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Kérdőívek a kutatásokban", name: "Kérdőívek a kutatásokban", href: "/tudastar/meroeszkozok", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "HRV-mérés", name: "HRV-mérés okosórával és gyűrűvel", href: "/tudastar/hrv-meres", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Oktatói képesítések", name: "Oktatói képesítések és oktatóválasztás", href: "/tudastar/oktatovalasztas", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Jógastílusok", name: "Jógastílusok", href: "/tudastar/jogastilusok", date: "2026-12-14", first: "2026-12-13" },
  { prefix: "Napi összeállítás", name: "Napi összeállítás", href: "/tudastar/napi-osszeallitas", date: "2026-12-13", first: "2026-12-13" },
];

const MONTHS = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];

/** 2026-12-10 → 2026. december 10. */
export function huDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}. ${MONTHS[m - 1]} ${d}.`;
}

/** A gyűjtemény átdolgozási dátuma a visszajelző űrlap `collection` szövege alapján; a Tudástár egészére a legfrissebb. */
export function revisionFor(collection: string): string {
  const hit = REVISIONS.find((r) => collection.startsWith(r.prefix));
  return hit ? hit.date : REVISIONS.map((r) => r.date).sort().at(-1)!;
}

/**
 * Az `Article` JSON-LD dátumai egy gyűjtemény vagy Tudástár-oldal útvonala alapján (audit, 2026. december 14.):
 * első közzététel és utolsó tartalmi átdolgozás, ISO-formában. Ismeretlen útvonalra üres objektum.
 */
export function articleDates(href: string): { datePublished?: string; dateModified?: string } {
  const hit = REVISIONS.find((r) => r.href === href);
  return hit ? { datePublished: hit.first, dateModified: hit.date } : {};
}
