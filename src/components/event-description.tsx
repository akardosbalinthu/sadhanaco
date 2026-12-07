import { Fragment, type ReactNode } from "react";

/**
 * Egy esemény admin felületen beírt, egyszerű szöveges leírása tagolt formában.
 * Szabályok (üres sor választja el a bekezdéseket):
 *  - egy bekezdés első sora címsor, ha rövid, és kérdőjelre vagy kettőspontra végződik
 *    (például „Hogyan zajlik?”, „Praktikus információk:”);
 *  - a „• ” vagy „- ” kezdetű sorok felsorolást alkotnak;
 *  - a http(s) címek kattintható linkek; a saját oldal címei ugyanabban a lapon nyílnak.
 */
export function EventDescription({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n\s*\n/).map((b) => b.split("\n").map((l) => l.trim()).filter(Boolean)).filter((b) => b.length);
  return (
    <div className={`space-y-5 text-ink-soft ${className}`}>
      {blocks.map((lines, i) => {
        const out: ReactNode[] = [];
        let rest = lines;
        if (rest.length > 0 && rest[0].length <= 60 && /[?:]$/.test(rest[0]) && !/^[•-]\s/.test(rest[0])) {
          out.push(
            <h2 key="h" className="pt-3 font-serif text-2xl text-forest">
              {rest[0].replace(/:$/, "")}
            </h2>,
          );
          rest = rest.slice(1);
        }
        // Egymást követő felsorolássorok listába, a többi sor bekezdésbe kerül.
        let para: string[] = [];
        let items: string[] = [];
        const flush = () => {
          if (para.length) out.push(<p key={`p${out.length}`} className="leading-relaxed">{linkify(para.join(" "))}</p>);
          if (items.length)
            out.push(
              <ul key={`u${out.length}`} className="space-y-1.5 pl-1">
                {items.map((it, k) => (
                  <li key={k} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="text-gold-ink">·</span>
                    <span>{linkify(it)}</span>
                  </li>
                ))}
              </ul>,
            );
          para = [];
          items = [];
        };
        for (const l of rest) {
          if (/^[•-]\s/.test(l)) {
            if (para.length) flush();
            items.push(l.replace(/^[•-]\s+/, ""));
          } else {
            if (items.length) flush();
            para.push(l);
          }
        }
        flush();
        return <Fragment key={i}>{out}</Fragment>;
      })}
    </div>
  );
}

const SITE_HOSTS = /^https?:\/\/(www\.)?akardosbalint\.hu/;

function linkify(s: string): ReactNode[] {
  return s.split(/(https?:\/\/[^\s)]+[^\s).,;!?])/g).map((part, i) => {
    if (!/^https?:\/\//.test(part)) return part;
    const internal = SITE_HOSTS.test(part);
    const label = part.replace(/^https?:\/\/(www\.)?/, "");
    return (
      <a
        key={i}
        href={internal ? part.replace(SITE_HOSTS, "") || "/" : part}
        {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        className="break-words text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink"
      >
        {label}
      </a>
    );
  });
}
