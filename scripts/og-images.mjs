/**
 * Megosztási képek (1200×630) előállítása (2026. december 12., audit): az általános kép és az élő alkalmak saját képe.
 * Futtatás a projekt gyökeréből: node scripts/og-images.mjs (a Playwrightot és a böngészőt a környezet adja).
 * A betűk a telepített @fontsource csomagokból jönnek, a színek a globals.css világos témájából.
 */
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import path from "node:path";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  ({ chromium } = require(path.join(execSync("npm root -g").toString().trim(), "playwright")));
}

const root = process.cwd();
// Beágyazva (data URL), mert a setContent-tel betöltött lap a helyi fájlokat nem olvashatja.
const font = (p) => `data:font/woff2;base64,${readFileSync(path.join(root, "node_modules", p)).toString("base64")}`;

const IMAGES = [
  {
    out: "src/app/opengraph-image.png",
    eyebrow: "Kardos Bálint · Upāya Társaság",
    title: "Ősi jógikus gyakorlatok modern tudományos alapon.",
    lines: ["Légzés és meditáció a túlterhelt hétköznapokra.", "Élő tréning és Meditációs Est Budapesten, online közösség."],
  },
  {
    out: "public/og/trening.png",
    eyebrow: "Egynapos élő tréning · Budapest",
    title: "Egy nap a légzéssel és a meditációval.",
    lines: ["Kis csoportban, előzetes tapasztalat nélkül is.", "Eszközök, amelyeket másnap reggeltől használhatsz."],
  },
  {
    out: "public/og/meditacios-est.png",
    eyebrow: "Meditációs Est · Budapest",
    title: "Egy nyugodt este, közös meditációval.",
    lines: ["Minden hónapban más téma és más meditáció.", "Kis csoportban, kezdőknek is, Kardos Bálinttal."],
  },
];

const html = ({ eyebrow, title, lines }) => `<!doctype html><html lang="hu"><head><meta charset="utf-8"><style>
@font-face { font-family: Garamond; font-weight: 500; src: url(${font("@fontsource/eb-garamond/files/eb-garamond-latin-500-normal.woff2")}) format("woff2"); unicode-range: U+0000-00FF; }
@font-face { font-family: Garamond; font-weight: 500; src: url(${font("@fontsource/eb-garamond/files/eb-garamond-latin-ext-500-normal.woff2")}) format("woff2"); unicode-range: U+0100-024F, U+1E00-1EFF; }
@font-face { font-family: Inter; font-weight: 100 900; src: url(${font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}) format("woff2"); unicode-range: U+0000-00FF; }
@font-face { font-family: Inter; font-weight: 100 900; src: url(${font("@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2")}) format("woff2"); unicode-range: U+0100-024F, U+1E00-1EFF; }
html, body { margin: 0; width: 1200px; height: 630px; background: #faf9f6; }
.frame { position: absolute; inset: 36px; border: 1px solid #c5a059aa; padding: 64px 74px; display: flex; flex-direction: column; }
.eyebrow { font: 500 21px/1 Inter, sans-serif; letter-spacing: .2em; text-transform: uppercase; color: #86662b; }
h1 { margin: 34px 0 0; font: 500 64px/1.12 Garamond, serif; color: #1c2520; max-width: 960px; }
hr { width: 90px; margin: 38px 0 30px; border: 0; border-top: 1px solid #c5a059; }
p { margin: 0; font: 400 26px/1.5 Inter, sans-serif; color: #4d544f; }
.site { margin-top: auto; font: 500 22px/1 Inter, sans-serif; color: #1f2421; letter-spacing: .02em; }
</style></head><body><div class="frame">
<div class="eyebrow">${eyebrow}</div><h1>${title}</h1><hr><p>${lines.join("<br>")}</p><div class="site">akardosbalint.hu</div>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const img of IMAGES) {
  await page.setContent(html(img), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() => ["500 64px Garamond", "400 26px Inter"].filter((f) => !document.fonts.check(f, "Őű")));
  if (missing.length) throw new Error(`Nem töltődött be: ${missing.join(", ")}`);
  await page.screenshot({ path: path.join(root, img.out), type: "png" });
  console.log("kész:", img.out);
}
await browser.close();
