import { Fragment, type ReactNode } from "react";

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
 */
export function BlogBody({ text }: { text: string }) {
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
                {inline(l)}
              </Fragment>
            ))}
          </p>,
        );
        para = [];
      }
      if (list) {
        const items = list.items.map((it, k) => <li key={k}>{inline(it)}</li>);
        out.push(list.ordered ? <ol key={`${i}o${out.length}`}>{items}</ol> : <ul key={`${i}u${out.length}`}>{items}</ul>);
        list = null;
      }
      if (quote.length) {
        out.push(
          <blockquote key={`${i}q${out.length}`}>
            {quote.map((l, k) => (
              <Fragment key={k}>
                {k > 0 && <br />}
                {inline(l)}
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m[2]} alt={m[1]} loading="lazy" decoding="async" />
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
        para.push(l);
      }
    }
    flush();
  });

  return <div className="blog-body">{out}</div>;
}

const SITE_HOSTS = /^https?:\/\/(www\.)?akardosbalint\.hu/;

function Anchor({ href, children }: { href: string; children: ReactNode }) {
  const internal = SITE_HOSTS.test(href) || href.startsWith("/");
  const target = SITE_HOSTS.test(href) ? href.replace(SITE_HOSTS, "") || "/" : href;
  return (
    <a href={target} {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

/** Soron belüli jelölések: link, félkövér, dőlt, sima webcím. */
function inline(s: string): ReactNode[] {
  const re = /(\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\))|(\*\*([^*]+)\*\*)|(\*([^*\s][^*]*)\*)|(https?:\/\/[^\s)]+[^\s).,;!?])/g;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const k = out.length;
    if (m[1]) out.push(<Anchor key={k} href={m[3]}>{inline(m[2])}</Anchor>);
    else if (m[4]) out.push(<strong key={k}>{inline(m[5])}</strong>);
    else if (m[6]) out.push(<em key={k}>{inline(m[7])}</em>);
    else if (m[8]) out.push(<Anchor key={k} href={m[8]}>{m[8].replace(/^https?:\/\/(www\.)?/, "")}</Anchor>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
