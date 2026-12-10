import { FIGURE, figureGeometry, type Pose } from "@/lib/asana-figure";

/**
 * Az ászana vonalas illusztrációja (2026. december 10.). Szerveroldali SVG, a színek a téma CSS-változóiból
 * jönnek, így sötét módban is olvasható. A távoli végtagok halványabbak, a talaj vékony arany vonal.
 */
export function AsanaFigure({ pose, title, className = "", size = "md" }: { pose: Pose; title: string; className?: string; size?: "sm" | "md" | "lg" }) {
  const g = figureGeometry(pose);
  const w = size === "sm" ? 3.6 : size === "lg" ? 4.2 : 4;
  return (
    <svg viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} role="img" aria-label={title} className={className}>
      <title>{title}</title>
      {pose.view === "top" && (
        <rect x={FIGURE.width / 2 - 46} y={6} width={92} height={FIGURE.height - 12} rx={8} fill="var(--color-gold-soft)" opacity={0.55} stroke="var(--color-gold)" strokeWidth={0.8} />
      )}
      {g.ground > 0 && (
        <line x1={16} y1={g.ground} x2={FIGURE.width - 16} y2={g.ground} stroke="var(--color-gold)" strokeWidth={1.2} strokeLinecap="round" />
      )}
      {g.ground > 0 && pose.prop !== "fal" && (
        <rect x={36} y={g.ground - 2.5} width={FIGURE.width - 72} height={2.5} rx={1.2} fill="var(--color-gold-soft)" />
      )}
      {pose.prop === "fal" && g.propX !== undefined && (
        <line x1={g.propX + 6} y1={8} x2={g.propX + 6} y2={g.ground} stroke="var(--color-gold)" strokeWidth={1.6} strokeLinecap="round" />
      )}
      <g fill="none" stroke="var(--color-forest)" strokeLinecap="round" strokeLinejoin="round">
        {g.segments
          .filter((s) => s.far)
          .map((s, i) => (
            <line key={`f${i}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth={s.kind === "extremity" ? w * 0.8 : w} opacity={0.35} />
          ))}
        {g.segments
          .filter((s) => !s.far)
          .map((s, i) => (
            <line key={`n${i}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth={s.kind === "torso" ? w * 1.25 : s.kind === "extremity" ? w * 0.8 : w} />
          ))}
        <circle cx={g.head.cx} cy={g.head.cy} r={g.head.r} strokeWidth={w * 0.9} fill="var(--color-paper, #FAF9F6)" />
      </g>
    </svg>
  );
}
