import { Fragment, type ReactNode } from "react";
import { AUTO_LINK_LIMIT, findMentions, linkedTechHrefs } from "@/lib/blog-links";

/** Az automatikus Tudástár-linkek állapota egy cikk megjelenítése alatt. */
type Linker = { used: Set<string>; count: number; off: boolean };

/**
 * A blogbejegyzés szövegének megjelenítése egyszerű jelölésekből (HTML nélkül, így nem lehet vele kódot becsempészni).
 * Bekezdéseket üres sor választ el. Jelölések:
 *   ## Alcím, ### Kisebb alcím
 *   - felsorolás (vagy • ), 1. számozott lista
 *   > idézet
 *   ![képleírás](https://...) önálló sorban: kép
 *   --- elválasztó vonal
 *   | fejléc | fejléc |  táblázat (a második sor | --- | --- |, külön bekezdésben)
 *   **félkövér**, *dőlt*, [link szövege](https://...), a sima webcímek is kattinthatók
 * Egy bekezdésen belül a sortörés megmarad.
 *
 * A Tudástár technikáinak első említése a bekezdésekben és a listákban automatikusan az adatlapra mutat
 * (src/lib/blog-links.ts). A kézzel linkelt technikát nem linkeljük újra, az alcímekben, a táblázatban
 * és a „Források” utáni részben nincs automatikus link.
 */
export function BlogBody({ text }: { text: string }) {
  const linker: Linker = { used: linkedTechHrefs(text), count: 0, off: false };
  const blocks = text
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((b) => b.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() !== ""))
    .filter((b) => b.length);

  const out: ReactNode[] = [];
  blocks.forEach((lines, i) => {
    // Táblázat: a bekezdés minden sora „|” jellel kezdődik, a második sor az elválasztó.
    if (lines.length >= 2 && lines.every((l) => l.trim().startsWith("|")) && /^\|?\s*:?-{3,}/.test(lines[1].trim())) {
      const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const [head, , ...rows] = lines;
      out.push(
        <div key={`${i}t`} className="blog-table">
          <table>
            <thead>
              <tr>
                {cells(head).map((c, k) => (
                  <th key={k}>{inline(c)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, k) => (
                <tr key={k}>
                  {cells(r).map((c, j) => (
                    <td key={j}>{inline(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      return;
    }
    let para: string[] = [];
    let list: { ordered: boolean; items: string[] } | null = null;
    let quote: string[] = [];
    const flush = () => {
      if (para.length) {
        out.push(
          <p key={`${i}p${out.length}`}>
            {para.map((l, k) => (
              <Fragment key={k}>
                {k > 0 && <br />}
                {inline(l, linker)}
              </Fragment>
            ))}
          </p>,
        );
        para = [];
      }
      if (list) {
        const items = list.items.map((it, k) => <li key={k}>{inline(it, linker)}</li>);
        out.push(list.ordered ? <ol key={`${i}o${out.length}`}>{items}</ol> : <ul key={`${i}u${out.length}`}>{items}</ul>);
        list = null;
      }
      if (quote.length) {
        out.push(
          <blockquote key={`${i}q${out.length}`}>
            {quote.map((l, k) => (
              <Fragment key={k}>
                {k > 0 && <br />}
                {inline(l, linker)}
              </Fragment>
            ))}
          </blockquote>,
        );
        quote = [];
      }
    };

    for (const raw of lines) {
      const l = raw.trim();
      let m: RegExpMatchArray | null;
      if ((m = l.match(/^(#{2,3})\s+(.+)$/))) {
        flush();
        out.push(m[1].length === 2 ? <h2 key={`${i}h${out.length}`}>{inline(m[2])}</h2> : <h3 key={`${i}h${out.length}`}>{inline(m[2])}</h3>);
      } else if (/^(-{3,}|\*{3,})$/.test(l)) {
        flush();
        out.push(<hr key={`${i}r${out.length}`} />);
      } else if ((m = l.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/))) {
        flush();
        out.push(
          <figure key={`${i}f${out.length}`}>
            {/* A képaláírás adja a kép nevét, ezért az alt üres: a felolvasó így nem mondja el kétszer (audit, 2026. december 14.).
                A width/height a betöltés előtti helyfoglaláshoz kell (CLS); a valódi arányt a h-auto megtartja. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m[2]} alt="" width={1600} height={900} loading="lazy" decoding="async" className="h-auto w-full" />
            {m[1] && <figcaption>{m[1]}</figcaption>}
          </figure>,
        );
      } else if ((m = l.match(/^(?:[-•*])\s+(.+)$/)) || (m = l.match(/^\d+[.)]\s+(.+)$/))) {
        const ordered = /^\d/.test(l);
        if (para.length || quote.length || (list && list.ordered !== ordered)) flush();
        if (!list) list = { ordered, items: [] };
        list.items.push(m[1]);
      } else if ((m = l.match(/^>\s?(.*)$/))) {
        if (para.length || list) flush();
        quote.push(m[1]);
      } else {
        if (list || quote.length) flush();
        if (/^(\*\*)?Források:?(\*\*)?$/i.test(l)) linker.off = true;
        para.push(l);
      }
    }
    flush();
  });

  return <div className="blog-body">{out}</div>;
}

const SITE_HOSTS = /^https?:\/\/(www\.)?akardosbalint\.hu/;

/** A cikkben minden link új lapon nyílik meg (Bálint kérése, 2026. december 10.), hogy az olvasó ne veszítse el a cikket. */
const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;
const NewTabNote = () => <span className="sr-only"> (új lapon nyílik meg)</span>;

function Anchor({ href, children }: { href: string; children: ReactNode }) {
  const target = SITE_HOSTS.test(href) ? href.replace(SITE_HOSTS, "") || "/" : href;
  return (
    <a href={target} {...NEW_TAB}>
      {children}
      <NewTabNote />
    </a>
  );
}

/** A szövegrészletben említett technikák első előfordulása link lesz (cikkenként legfeljebb AUTO_LINK_LIMIT). */
function autolink(s: string, linker: Linker | undefined, keyBase: number): ReactNode[] {
  if (!linker || linker.off || linker.count >= AUTO_LINK_LIMIT) return [s];
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of findMentions(s)) {
    if (linker.used.has(m.href) || linker.count >= AUTO_LINK_LIMIT) continue;
    linker.used.add(m.href);
    linker.count++;
    if (m.start > last) out.push(s.slice(last, m.start));
    out.push(
      <a key={`${keyBase}-${m.start}`} href={m.href} data-tudastar="" {...NEW_TAB}>
        {s.slice(m.start, m.end)}
        <NewTabNote />
      </a>,
    );
    last = m.end;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

/** Soron belüli jelölések: link, félkövér, dőlt, sima webcím; a sima szövegben automatikus Tudástár-linkek. */
function inline(s: string, linker?: Linker): ReactNode[] {
  const re = /(\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\))|(\*\*([^*]+)\*\*)|(\*([^*\s][^*]*)\*)|(https?:\/\/[^\s)]+[^\s).,;!?])/g;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(...autolink(s.slice(last, m.index), linker, out.length));
    const k = out.length;
    if (m[1]) out.push(<Anchor key={k} href={m[3]}>{inline(m[2])}</Anchor>);
    else if (m[4]) out.push(<strong key={k}>{inline(m[5], linker)}</strong>);
    else if (m[6]) out.push(<em key={k}>{inline(m[7], linker)}</em>);
    else if (m[8]) out.push(<Anchor key={k} href={m[8]}>{m[8].replace(/^https?:\/\/(www\.)?/, "")}</Anchor>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...autolink(s.slice(last), linker, out.length));
  return out;
}
