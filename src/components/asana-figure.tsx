import { FIGURE, figureGeometry, type Capsule, type Pose } from "@/lib/asana-figure";

type Pt = { x: number; y: number };

/** Kúpos testrész körvonala: két érintővonal és a két végén félkör. */
function capsulePath({ a, b, ra, rb }: Capsule): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 0.001;
  const nx = -dy / len;
  const ny = dx / len;
  const f = (n: number) => n.toFixed(2);
  return [
    `M${f(a.x + nx * ra)} ${f(a.y + ny * ra)}`,
    `L${f(b.x + nx * rb)} ${f(b.y + ny * rb)}`,
    `A${f(rb)} ${f(rb)} 0 0 0 ${f(b.x - nx * rb)} ${f(b.y - ny * rb)}`,
    `L${f(a.x - nx * ra)} ${f(a.y - ny * ra)}`,
    `A${f(ra)} ${f(ra)} 0 0 0 ${f(a.x + nx * ra)} ${f(a.y + ny * ra)}`,
    "Z",
  ].join("");
}

const dir = (deg: number): Pt => ({ x: Math.cos((deg * Math.PI) / 180), y: Math.sin((deg * Math.PI) / 180) });

/**
 * Az ászana illusztrációja (2026. december 10.): telt, arányos testforma ízületi szögekből, szerveroldali SVG.
 * A színek a téma CSS-változóiból jönnek (sötét módban is olvasható). A távoli végtagok halványabbak.
 * Anatómiai jelölések (közepes és nagy méretben): a gerinc íve (arany szaggatott vonal), a testsúlyt viselő
 * talajpontok, a térd és a boka egy függőlegesben, valamint a nyúlás iránya álló és ülő helyzetben.
 * A felfelé néző talp (lótusz, félig lótusz) arany sávot kap, hogy látsszon, hol fekszik a lábfej.
 */
export function AsanaFigure({
  pose,
  title,
  className = "",
  size = "md",
  cues = size === "md" || size === "lg",
}: {
  pose: Pose;
  title: string;
  className?: string;
  size?: "xs" | "sm" | "md" | "lg";
  cues?: boolean;
}) {
  const g = figureGeometry(pose);
  const { k, dx, dy } = g.transform;
  const px = (n: number) => n / k; // képernyő-pixel → nyers egység
  const outline = px(size === "xs" ? 3.6 : size === "sm" ? 1.8 : 1.25);
  const r = g.raw;

  // Gerincív: medence → derék → nyak → fej közepe, sima görbével.
  const spine = `M${r.hip.x} ${r.hip.y} Q${r.mid.x} ${r.mid.y} ${(r.mid.x + r.neck.x) / 2} ${(r.mid.y + r.neck.y) / 2} T${r.neck.x} ${r.neck.y} L${r.head.x} ${r.head.y}`;

  const plumbs = cues ? r.plumbs : [];

  // Nyúlás iránya: ha a gerinc nagyjából függőlegesen felfelé áll.
  const upright = cues && r.upright;
  const crown = { x: r.head.x, y: r.head.y - r.headR };

  const face = r.face;
  const nose =
    face !== undefined
      ? (() => {
          const d = dir(face);
          const base = { x: r.head.x + d.x * r.headR * 0.9, y: r.head.y + d.y * r.headR * 0.9 };
          const tip = { x: base.x + d.x * 3.2, y: base.y + d.y * 3.2 };
          const n = dir(face + 90);
          const up = { x: base.x - n.x * 2.6 - d.x * 0.6, y: base.y - n.y * 2.6 - d.y * 0.6 };
          const down = { x: base.x + n.x * 0.6, y: base.y + n.y * 0.6 };
          return `M${up.x} ${up.y} L${tip.x} ${tip.y + 0} L${down.x} ${down.y}Z`;
        })()
      : undefined;

  return (
    <svg viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} role="img" aria-label={title} className={className}>
      <title>{title}</title>
      {pose.view === "top" && (
        <rect x={FIGURE.width / 2 - 50} y={5} width={100} height={FIGURE.height - 10} rx={8} fill="var(--color-gold-soft)" opacity={0.5} stroke="var(--color-gold)" strokeWidth={0.8} />
      )}
      {g.ground > 0 && pose.prop !== "fal" && (
        <rect x={30} y={g.ground} width={FIGURE.width - 60} height={3} rx={1.5} fill="var(--color-gold-soft)" />
      )}
      {g.ground > 0 && <line x1={14} y1={g.ground} x2={FIGURE.width - 14} y2={g.ground} stroke="var(--color-gold)" strokeWidth={1} strokeLinecap="round" />}
      {pose.prop === "fal" && g.propX !== undefined && (
        <rect x={g.propX + 4} y={8} width={6} height={g.ground - 8} fill="var(--color-gold-soft)" stroke="var(--color-gold)" strokeWidth={0.8} />
      )}

      <g transform={`translate(${dx.toFixed(2)} ${dy.toFixed(2)}) scale(${k.toFixed(4)})`}>
        {g.parts.map((part) => {
          const paths = part.capsules.map(capsulePath);
          const joints = part.capsules.flatMap((c) => [
            { ...c.a, r: c.ra },
            { ...c.b, r: c.rb },
          ]);
          return (
            <g key={part.id} opacity={part.far ? 0.5 : 1}>
              {/* Körvonal: vastagabb, sötét réteg alul, rá a kitöltés, így a testrész egyetlen sziluett. */}
              <g fill="var(--color-forest)" stroke="var(--color-forest)" strokeWidth={outline * 2} strokeLinejoin="round">
                {paths.map((d, i) => (
                  <path key={i} d={d} />
                ))}
                {joints.map((j, i) => (
                  <circle key={`j${i}`} cx={j.x} cy={j.y} r={j.r} />
                ))}
              </g>
              <g fill={part.far ? "var(--color-paper-deep)" : part.id === "torso" ? "var(--color-moss-tint)" : "var(--color-paper)"}>
                {paths.map((d, i) => (
                  <path key={i} d={d} />
                ))}
                {joints.map((j, i) => (
                  <circle key={`j${i}`} cx={j.x} cy={j.y} r={j.r} />
                ))}
              </g>
              {part.soles?.map((t, i) => (
                <line key={`s${i}`} x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} stroke="var(--color-gold)" strokeWidth={t.r * 1.1} strokeLinecap="round" opacity={0.9} />
              ))}
              {part.id === "torso" && (
                <>
                  <circle cx={r.head.x} cy={r.head.y} r={r.headR} fill="var(--color-moss-tint)" stroke="var(--color-forest)" strokeWidth={outline * 1.6} />
                  {nose && <path d={nose} fill="var(--color-moss-tint)" stroke="var(--color-forest)" strokeWidth={outline * 1.2} strokeLinejoin="round" />}
                  {nose && <circle cx={r.head.x + dir(face!).x * r.headR * 0.42 - dir(face! + 90).x * 2.4} cy={r.head.y + dir(face!).y * r.headR * 0.42 - dir(face! + 90).y * 2.4} r={0.9} fill="var(--color-forest)" />}
                </>
              )}
            </g>
          );
        })}

        {cues && (
          <g fill="none" stroke="var(--color-gold)" strokeLinecap="round">
            <path d={spine} strokeWidth={px(1.6)} strokeDasharray={`${px(3)} ${px(2.6)}`} />
            {plumbs.map((l, i) => (
              <line key={i} x1={l.x} y1={l.y} x2={l.x} y2={r.groundY + px(2)} strokeWidth={px(1.1)} strokeDasharray={`${px(1)} ${px(2.4)}`} />
            ))}
            {upright && (
              <>
                <line x1={crown.x} y1={crown.y - px(4)} x2={crown.x} y2={crown.y - px(15)} strokeWidth={px(1.4)} />
                <path d={`M${crown.x - px(3.2)} ${crown.y - px(11.5)} L${crown.x} ${crown.y - px(15.5)} L${crown.x + px(3.2)} ${crown.y - px(11.5)}`} strokeWidth={px(1.4)} strokeLinejoin="round" />
              </>
            )}
          </g>
        )}
        {cues &&
          r.contacts.map((c, i) => (
            <ellipse key={i} cx={c.x} cy={r.groundY + px(1.2)} rx={px(4.5)} ry={px(1.8)} fill="var(--color-gold)" opacity={0.85} />
          ))}
      </g>
    </svg>
  );
}
