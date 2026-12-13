/**
 * Az ászana-illusztrációk geometriája (2026. december 10.): egyszerű, oldal- vagy szemből nézett vonalas figura,
 * ízületi szögekből számolva (előremenő kinematika), így minden testhelyzetben azonosak a testarányok.
 *
 * Szögek fokban, képernyő-koordinátában: 0 = jobbra, 90 = lefelé, -90 = felfelé, 180 = balra.
 * A figura alapból jobbra néz. A legalsó pont automatikusan a talajvonalra kerül, vízszintesen középre.
 */

export type Limb = {
  /** Felkar / comb szöge. */
  a: number;
  /** Alkar / lábszár szöge. */
  b: number;
  /** Lábfej vagy kézfej szöge (opcionális). */
  c?: number;
  /**
   * Vetületi rövidülés (0–1): a felkar / comb és az alkar / lábszár látszó hossza, ha a végtag a néző felé vagy
   * tőle elfelé áll (például szemből nézett ülésben a comb előre mutat). Alapból 1.
   */
  s?: [number, number];
  /** A lábfej vagy kézfej látszó hossza (0–1), alapból 1 (szemből nézve c nélkül rövid). */
  f?: number;
  /** A végtag a törzs mögött van (szemből nézve): halványabban, a törzs alá rajzolva, például hát mögé kulcsolt kar. */
  back?: boolean;
  /** Felfelé néző talp (lótusz, félig lótusz): a talp vonala kiemelve, hogy látsszon, hol fekszik a lábfej. */
  sole?: boolean;
};

export type Pose = {
  /** Oldalnézet (a távoli végtagok halványabbak), szemből nézet (mindkét oldal egyforma), vagy felülnézet (fekvő helyzetek, talajvonal nélkül). */
  view: "side" | "front" | "top";
  /** A törzs alsó (medence → mellkas) és felső (mellkas → nyak) szakaszának szöge. */
  torso: [number, number];
  /** Nyak → fej szöge. */
  head: number;
  /** Közeli és távoli (szemből nézve: jobb és bal) kar. */
  arms: [Limb, Limb];
  /** Közeli és távoli (szemből nézve: jobb és bal) láb. */
  legs: [Limb, Limb];
  /** Szemből nézve a vállak és a csípők fél szélessége (alapból 12 és 8). */
  width?: { shoulder?: number; hip?: number };
  /** Szemből nézve a néző felé hajló törzs rövidülése (0–1), például terpeszes előrehajlásban. */
  torsoScale?: number;
  /** Kellék a rajzon: matrac helyett fal, szék vagy párna. */
  prop?: "fal" | "parna";
  /**
   * Szemből nézett ülés vagy lábtartás (2026. december 13.): a lábak a medence elé kerülnek, a combok és a lábszárak
   * külön rétegben, így látszik, hová kerül a lábfej. Az értéke a felül fekvő lábszár indexe (0 vagy 1).
   */
  seated?: 0 | 1;
};

const L = { torsoLow: 30, torsoHigh: 30, neck: 17, head: 10, upperArm: 30, foreArm: 28, hand: 7, thigh: 42, shin: 40, foot: 11 };

/** A testrészek vastagsága (sugár, nyers egységben): vállnál, könyöknél vastagabb, csuklónál, bokánál vékonyabb. */
export const RADII = {
  pelvis: 9.8, waist: 8.9, chest: 10.2, shoulder: 8, neck: 3.8,
  upperArm: [4.9, 3.7], foreArm: [3.7, 2.7], hand: [2.6, 2],
  thigh: [7.6, 4.9], shin: [4.9, 3.1], foot: [2.9, 2],
};

export const FIGURE = { width: 240, height: 200, ground: 180 };

type P = { x: number; y: number };
const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: P, angle: number, len: number): P => ({ x: p.x + len * Math.cos(rad(angle)), y: p.y + len * Math.sin(rad(angle)) });
const lerp = (a: P, b: P, t: number): P => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

export type Segment = { x1: number; y1: number; x2: number; y2: number; far: boolean; kind: "torso" | "limb" | "extremity" };

/** Kúpos testrész két végponttal és sugarakkal (nyers koordinátában). */
export type Capsule = { a: P; b: P; ra: number; rb: number };
/** Egy rétegnyi összefüggő testrész (egy kontúrral rajzolva). */
export type Part = { id: string; far: boolean; capsules: Capsule[]; soles?: { a: P; b: P; r: number }[] };

export type Geometry = {
  /** Átalakított szakaszok (az ellenőrző szkriptnek és egyszerű rajzhoz). */
  segments: Segment[];
  head: { cx: number; cy: number; r: number };
  ground: number;
  prop?: Pose["prop"];
  propX?: number;
  /** Telt rajzhoz: nyers koordinátájú testrészek rétegsorrendben, és a nyers → képernyő átalakítás. */
  parts: Part[];
  transform: { k: number; dx: number; dy: number };
  raw: {
    hip: P; mid: P; neck: P; head: P; headR: number;
    /** A tekintet iránya (fokban), oldalnézetben. */
    face?: number;
    /** Álló vagy ülő, függőleges gerinc: a nyúlás iránya jelölhető. */
    upright: boolean;
    /** Hajlított térd a talajon álló boka fölött (a függőleges segédvonalhoz). */
    plumbs: P[];
    /** Térd és boka lábanként, a talajjal érintkező pontok, a nyújtás iránya. */
    legs: { knee: P; ankle: P; far: boolean }[];
    contacts: P[];
    groundY: number;
  };
};

export function figureGeometry(pose: Pose): Geometry {
  const hipC: P = { x: 0, y: 0 };
  const ts = pose.torsoScale ?? 1;
  const mid = step(hipC, pose.torso[0], L.torsoLow * ts);
  const neck = step(mid, pose.torso[1], L.torsoHigh * ts);
  const head = step(neck, pose.head, L.neck * ts);
  const front = pose.view !== "side";
  const top = pose.view === "top";
  const sw = front ? (pose.width?.shoulder ?? 12) : 0;
  const hw = front ? (pose.width?.hip ?? 8) : 0;
  const shoulderC = step(neck, pose.torso[1] + 180, 5);
  const hipBase = (i: number): P => (top ? step(hipC, pose.torso[0] + (i === 0 ? 90 : -90), hw) : { x: i === 0 ? hw : -hw, y: 0 });
  const segs: Segment[] = [];
  const blobs: { p: P; r: number }[] = [];
  const push = (a: P, b: P, far: boolean, kind: Segment["kind"]) => segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, far, kind });
  const cap = (a: P, b: P, ra: number, rb: number): Capsule => {
    blobs.push({ p: a, r: ra }, { p: b, r: rb });
    return { a, b, ra, rb };
  };

  // Törzs: medence → derék → mellkas → váll → nyak. Szemből szélesebb medence és mellkas.
  const chest = lerp(mid, neck, 0.45);
  const wide = front ? 1.25 : 1;
  const torsoCaps: Capsule[] = [
    cap(hipC, mid, RADII.pelvis * (front ? Math.max(1, hw / 7) : 1), RADII.waist * wide),
    cap(mid, chest, RADII.waist * wide, RADII.chest * wide),
    cap(chest, shoulderC, RADII.chest * wide, RADII.shoulder * (front ? Math.max(1.2, sw / 7) : 1)),
    cap(neck, step(neck, pose.head, L.neck - L.head * 0.6), RADII.neck, RADII.neck),
  ];
  push(hipC, mid, false, "torso");
  push(mid, neck, false, "torso");
  if (front) {
    const perp = pose.torso[1] + 90;
    push(step(shoulderC, perp, sw), step(shoulderC, perp + 180, sw), false, "torso");
    push(hipBase(0), hipBase(1), false, "torso");
  }
  push(neck, step(neck, pose.head, L.neck - L.head), false, "torso");
  blobs.push({ p: head, r: L.head });
  // Álló és ülő helyzetben a fej fölött hely marad a nyúlás irányát jelző nyílnak.
  const spineDeg = (Math.atan2(neck.y, neck.x) * 180) / Math.PI;
  const upright = !top && Math.abs(spineDeg + 90) < 22 && Math.abs(((pose.head + 90 + 540) % 360) - 180) < 30;
  if (upright) blobs.push({ p: { x: head.x, y: head.y - L.head - 14 }, r: 2 });

  const arms: Part[] = pose.arms.map((arm, i) => {
    const far = (!front && i === 1) || (front && !!arm.back);
    const base = front ? step(shoulderC, pose.torso[1] + (i === 0 ? 90 : -90), sw) : shoulderC;
    const elbow = step(base, arm.a, L.upperArm * (arm.s?.[0] ?? 1));
    const wrist = step(elbow, arm.b, L.foreArm * (arm.s?.[1] ?? 1));
    const caps = [cap(base, elbow, RADII.upperArm[0], RADII.upperArm[1]), cap(elbow, wrist, RADII.foreArm[0], RADII.foreArm[1])];
    push(base, elbow, far, "limb");
    push(elbow, wrist, far, "limb");
    const hc = arm.c ?? arm.b;
    const tip = step(wrist, hc, L.hand * (arm.f ?? 1));
    caps.push(cap(wrist, tip, RADII.hand[0], RADII.hand[1]));
    if (arm.c !== undefined) push(wrist, tip, far, "extremity");
    return { id: front ? (arm.back ? `back-arm-${i}` : `arm-${i}`) : far ? "far-arm" : "near-arm", far, capsules: caps };
  });
  const legInfo: { knee: P; ankle: P; far: boolean; toe: P; heel: P }[] = [];
  const seated = front && pose.seated !== undefined;
  const legs: Part[] = pose.legs.flatMap((leg, i) => {
    const far = (!front && i === 1) || (front && !!leg.back);
    const base = front ? hipBase(i) : hipC;
    const knee = step(base, leg.a, L.thigh * (leg.s?.[0] ?? 1));
    const ankle = step(knee, leg.b, L.shin * (leg.s?.[1] ?? 1));
    const caps = [cap(base, knee, RADII.thigh[0], RADII.thigh[1]), cap(knee, ankle, RADII.shin[0], RADII.shin[1])];
    push(base, knee, far, "limb");
    push(knee, ankle, far, "limb");
    // Lábfej: a sarok kissé a boka mögé nyúlik. Oldalnézetben c nélkül semleges bokával, a test eleje felé mutat; szemből rövid, lefelé álló lábfej.
    const fc = leg.c ?? (front ? leg.b : leg.b - 90);
    const flen = (leg.c === undefined && front ? L.foot * 0.45 : L.foot) * (leg.f ?? 1);
    const heel = step(ankle, fc + 180, 2.5);
    const toe = step(ankle, fc, flen);
    caps.push(cap(heel, toe, RADII.foot[0], RADII.foot[1]));
    if (leg.c !== undefined) push(ankle, toe, far, "extremity");
    legInfo.push({ knee, ankle, far, toe, heel });
    // A talp vonala: a lábfej felső (a nézőhöz közelebbi) szélén, felfelé néző talpnál.
    const soles = leg.sole ? [{ a: heel, b: toe, r: RADII.foot[1] }] : undefined;
    if (seated) {
      // Comb és lábszár külön rétegben: a combok a medence előtt, rajtuk a lábszárak és a lábfejek.
      return [
        { id: `thigh-${i}`, far, capsules: [caps[0]] },
        { id: `shin-${i}`, far, capsules: caps.slice(1), soles },
      ];
    }
    return [{ id: front ? (leg.back ? `back-leg-${i}` : `leg-${i}`) : far ? "far-leg" : "near-leg", far, capsules: caps, soles }];
  });

  // Ha nem fér el, arányosan kicsinyítjük; a test legalsó felszíne kerül a talajra (felülnézetben középre).
  const minX = Math.min(...blobs.map((b) => b.p.x - b.r));
  const maxX = Math.max(...blobs.map((b) => b.p.x + b.r));
  const minY = Math.min(...blobs.map((b) => b.p.y - b.r));
  const maxY = Math.max(...blobs.map((b) => b.p.y + b.r));
  const availH = top ? FIGURE.height - 16 : FIGURE.ground - 1 - 8;
  const k = Math.min(1.15, (FIGURE.width - 20) / (maxX - minX), availH / (maxY - minY));
  const dx = FIGURE.width / 2 - (k * (minX + maxX)) / 2;
  const dy = top ? FIGURE.height / 2 - (k * (minY + maxY)) / 2 : FIGURE.ground - 1 - k * maxY;
  const tx = (x: number) => k * x + dx;
  const ty = (y: number) => k * y + dy;
  const sh = (s: Segment): Segment => ({ ...s, x1: tx(s.x1), x2: tx(s.x2), y1: ty(s.y1), y2: ty(s.y2) });

  // Talajjal érintkező pontok (a testsúly helye): a felszín a talajvonal közelében.
  const groundY = maxY;
  const contacts: P[] = [];
  if (!top) {
    for (const b of blobs) if (groundY - (b.p.y + b.r) < 1.6) contacts.push({ x: b.p.x, y: groundY });
    contacts.sort((a, b) => a.x - b.x);
  }
  const merged: P[] = [];
  for (const c of contacts) if (!merged.length || c.x - merged[merged.length - 1].x > 9) merged.push(c);

  const over = pose.seated ?? 1;
  const order: string[] = !front
    ? ["far-arm", "far-leg", "torso", "near-leg", "near-arm"]
    : seated
      ? ["back-arm-0", "back-arm-1", "torso", "thigh-0", "thigh-1", `shin-${1 - over}`, `shin-${over}`, "arm-0", "arm-1"]
      : ["back-arm-0", "back-arm-1", "back-leg-0", "back-leg-1", "leg-0", "leg-1", "torso", "arm-0", "arm-1"];
  const all: Part[] = [...arms, ...legs, { id: "torso", far: false, capsules: torsoCaps }];
  const parts = order.map((id) => all.find((p) => p.id === id)!).filter(Boolean);

  return {
    segments: segs.map(sh),
    head: { cx: tx(head.x), cy: ty(head.y), r: L.head * k },
    ground: top ? -1 : FIGURE.ground,
    prop: pose.prop,
    propX: tx(maxX) + 4,
    parts,
    transform: { k, dx, dy },
    raw: {
      hip: hipC, mid, neck, head, headR: L.head,
      face: front ? undefined : pose.head + 90,
      upright,
      plumbs: top
        ? []
        : legInfo
            .filter((l, i) => {
              const leg = pose.legs[i];
              const bend = Math.abs(((leg.b - leg.a + 540) % 360) - 180);
              return !l.far && bend > 25 && maxY - l.ankle.y < 7 && l.ankle.y - l.knee.y > 18 && Math.abs(l.knee.x - l.ankle.x) < 9;
            })
            .map((l) => l.knee),
      legs: legInfo.map(({ knee, ankle, far }) => ({ knee, ankle, far })),
      contacts: merged,
      groundY,
    },
  };
}

/** Az illusztráción megjelenő anatómiai jelölések (a jelmagyarázathoz). */
export function figureCues(pose: Pose) {
  const r = figureGeometry(pose).raw;
  return { spine: true, contacts: r.contacts.length > 0, plumb: r.plumbs.length > 0, upright: r.upright };
}
