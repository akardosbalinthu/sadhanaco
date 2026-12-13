/**
 * A Tudástár gyűjteményeinek utolsó tartalmi átdolgozása (a git-történetből, kézzel frissítve).
 * Tartalmi változásnál (új adatlap, javított adat, új forrás) írd át a dátumot; a puszta formai módosítás nem számít.
 */
export const REVISIONS: { prefix: string; name: string; href: string; date: string; first: string }[] = [
  { prefix: "Az Ászanák Enciklopédiája", name: "Az Ászanák Enciklopédiája", href: "/asanak", date: "2026-12-11", first: "2026-12-10" },
  { prefix: "A Légzéstechnikák Enciklopédiája", name: "A Légzéstechnikák Enciklopédiája", href: "/legzestechnikak", date: "2026-12-07", first: "2026-12-07" },
  { prefix: "A Meditációk Enciklopédiája", name: "A Meditációk Enciklopédiája", href: "/meditaciok", date: "2026-12-07", first: "2026-12-07" },
  { prefix: "A Mantrák Enciklopédiája", name: "A Mantrák Enciklopédiája", href: "/mantrak", date: "2026-12-07", first: "2026-12-07" },
  { prefix: "Kutatástár", name: "Kutatástár", href: "/kutatastar", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Fogalomtár", name: "Fogalomtár", href: "/fogalomtar", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Életmódorvoslás", name: "Az életmódorvoslás hat pillére", href: "/eletmodorvoslas", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Tévhitek", name: "Tévhitek", href: "/tevhitek", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Mudrák és bandhák", name: "Mudrák és bandhák", href: "/mudrak", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Idővonal", name: "Idővonal", href: "/tudastar/idovonal", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Klasszikus szövegek", name: "Klasszikus szövegek", href: "/klasszikus-szovegek", date: "2026-12-13", first: "2026-12-13" },
  { prefix: "Ülés és kellékek", name: "Ülés és kellékek", href: "/tudastar/ules", date: "2026-12-13", first: "2026-12-13" },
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
