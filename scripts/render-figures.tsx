/** Az ászana-rajzok kontaktlapja ellenőrzéshez: npx tsx scripts/render-figures.tsx <kimeneti mappa> [slug,slug] */
import React from "react";
(globalThis as unknown as { React: typeof React }).React = React;
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "fs";
import { ASANAS } from "../src/data/asanas";
import { AsanaFigure } from "../src/components/asana-figure";
const out = process.argv[2] ?? ".";
const only = process.argv[3]?.split(",");
const list = only ? ASANAS.filter((a) => only.includes(a.slug)) : ASANAS;
const css = `:root{--color-paper:#faf9f6;--color-paper-deep:#f2efe8;--color-moss-tint:#e4ebe6;--color-forest:#1c2520;--color-gold:#c5a059;--color-gold-soft:#e9dcc0}
body{margin:0;background:#fff;font:11px sans-serif}.g{display:grid;grid-template-columns:repeat(6,240px);gap:6px}.c{border:1px solid #ddd}.c svg{width:240px;height:200px;display:block}`;
const per = 24;
for (let p = 0; p * per < list.length; p++) {
  const cells = list.slice(p * per, (p + 1) * per).map((a) => `<div class="c">${renderToStaticMarkup(<AsanaFigure pose={a.pose} title={a.name} size="lg" />)}<div>${a.number}. ${a.slug}</div></div>`).join("");
  writeFileSync(`${out}/sheet-${p}.html`, `<!doctype html><style>${css}</style><div class="g">${cells}</div>`);
}
console.log(list.length);
