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
  /** Kellék a rajzon: matrac helyett fal, szék vagy párna. */
  prop?: "fal" | "parna";
};

const L = { torsoLow: 30, torsoHigh: 30, neck: 17, head: 10, upperArm: 30, foreArm: 28, hand: 7, thigh: 42, shin: 40, foot: 11 };

export const FIGURE = { width: 240, height: 200, ground: 180 };

type P = { x: number; y: number };
const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: P, angle: number, len: number): P => ({ x: p.x + len * Math.cos(rad(angle)), y: p.y + len * Math.sin(rad(angle)) });

export type Segment = { x1: number; y1: number; x2: number; y2: number; far: boolean; kind: "torso" | "limb" | "extremity" };
export type Geometry = { segments: Segment[]; head: { cx: number; cy: number; r: number }; ground: number; prop?: Pose["prop"]; propX?: number };

export function figureGeometry(pose: Pose): Geometry {
  const hipC: P = { x: 0, y: 0 };
  const mid = step(hipC, pose.torso[0], L.torsoLow);
  const neck = step(mid, pose.torso[1], L.torsoHigh);
  const head = step(neck, pose.head, L.neck);
  const front = pose.view !== "side";
  const top = pose.view === "top";
  const sw = front ? (pose.width?.shoulder ?? 12) : 0;
  const hw = front ? (pose.width?.hip ?? 8) : 0;
  // A váll kicsivel a nyak alatt, a törzs vonalán.
  const shoulderC = step(neck, pose.torso[1] + 180, 5);
  // A medence szemből vízszintes (a lábak tartják), felülnézetben merőleges a törzsre.
  const hipBase = (i: number): P => (top ? step(hipC, pose.torso[0] + (i === 0 ? 90 : -90), hw) : { x: i === 0 ? hw : -hw, y: 0 });
  const segs: Segment[] = [];
  const pts: P[] = [hipC, mid, neck, { x: head.x, y: head.y + L.head }, { x: head.x, y: head.y - L.head }, { x: head.x - L.head, y: head.y }, { x: head.x + L.head, y: head.y }];
  const push = (a: P, b: P, far: boolean, kind: Segment["kind"]) => {
    segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, far, kind });
    pts.push(a, b);
  };

  push(hipC, mid, false, "torso");
  push(mid, neck, false, "torso");
  if (front) {
    // Vállöv és medence szemből: vízszintes vonal a törzsre merőlegesen.
    const perp = pose.torso[1] + 90;
    push(step(shoulderC, perp, sw), step(shoulderC, perp + 180, sw), false, "torso");
    push(hipBase(0), hipBase(1), false, "torso");
  }

  pose.arms.forEach((arm, i) => {
    const far = !front && i === 1;
    const base = front ? step(shoulderC, pose.torso[1] + (i === 0 ? 90 : -90), sw) : shoulderC;
    const elbow = step(base, arm.a, L.upperArm);
    const wrist = step(elbow, arm.b, L.foreArm);
    push(base, elbow, far, "limb");
    push(elbow, wrist, far, "limb");
    if (arm.c !== undefined) push(wrist, step(wrist, arm.c, L.hand), far, "extremity");
  });
  pose.legs.forEach((leg, i) => {
    const far = !front && i === 1;
    const base = front ? hipBase(i) : hipC;
    const knee = step(base, leg.a, L.thigh);
    const ankle = step(knee, leg.b, L.shin);
    push(base, knee, far, "limb");
    push(knee, ankle, far, "limb");
    if (leg.c !== undefined) push(ankle, step(ankle, leg.c, L.foot), far, "extremity");
  });

  // A nyak a fej széléig ér.
  push(neck, step(neck, pose.head, L.neck - L.head), false, "torso");

  // Ha nem fér el, arányosan kicsinyítjük; utána talajra (felülnézetben középre) és vízszintesen középre igazítjuk.
  const minX = Math.min(...pts.map((p) => p.x));
  const maxX = Math.max(...pts.map((p) => p.x));
  const maxY = Math.max(...pts.map((p) => p.y));
  const minY = Math.min(...pts.map((p) => p.y));
  const availH = top ? FIGURE.height - 16 : FIGURE.ground - 3 - 8;
  const k = Math.min(1, (FIGURE.width - 24) / (maxX - minX), availH / (maxY - minY));
  const dx = FIGURE.width / 2 - (k * (minX + maxX)) / 2;
  const dy = top ? FIGURE.height / 2 - (k * (minY + maxY)) / 2 : FIGURE.ground - 3 - k * maxY;
  const tx = (x: number) => k * x + dx;
  const ty = (y: number) => k * y + dy;
  const sh = (s: Segment): Segment => ({ ...s, x1: tx(s.x1), x2: tx(s.x2), y1: ty(s.y1), y2: ty(s.y2) });
  return {
    segments: segs.map(sh),
    head: { cx: tx(head.x), cy: ty(head.y), r: L.head * k },
    ground: top ? -1 : FIGURE.ground,
    prop: pose.prop,
    propX: tx(maxX) + 4,
  };
}
