import "server-only";
import { emailShell, escapeHtml as esc } from "@/lib/email";
import { formatEventDate, formatHuf, formatTime } from "@/lib/site";
import { keremUrl, trackedUrl, type LinkKey } from "@/lib/arm/links";
import type { ArmEvent } from "@/lib/arm/events";

/**
 * „Személyes levél” megjelenítő (ARM 3.0): olyan, mintha Bálint egy barátjának írna. Rövid bekezdések, szöveges linkek,
 * nincs kép, nincs logó, nincs színes sáv; gomb helyett aláhúzott link. A szöveges (plain text) változat egyenrangú:
 * minden link teljes címmel szerepel benne.
 *
 * Hangnem (docs/hangnem.md): a felhasználónak látható szövegben nincs gondolatjel, és nincs „nemcsak X, hanem Y”
 * szerkezet. Az utóirat jele „Ui.”. A nyitott hurok csendes kíváncsiság, nem függővég.
 */
export type ArmBlock =
  | { p: string }
  | { h: string }
  | { ul: string[] }
  | { ol: string[] }
  | { small: string }
  /** Egy bekezdés egy követett linkkel: `before` + link + `after`. */
  | { link: { key: LinkKey; label: string; before?: string; after?: string } }
  /** Profilozó kérdés: több követett link listában („kattints arra, ami igaz rád”). */
  | { choice: { options: { key: LinkKey; label: string }[] } }
  /** Gombos jelentkezés: a weboldalra visz, ott egy gombnyomással rögzül (hand-raise, hozzájárulás). */
  | { kerem: { key: string; label: string; before?: string; after?: string } }
  /** Utóirat (P.S. Method). */
  | { ui: string; link?: { key: LinkKey; label: string } }
  /** Az esemény adatai (eseménybevezető levelekben). */
  | { event: true };

export type ArmLetter = {
  /** Levélazonosító a méréshez, például sos2:e01, sub-alvas:2, triad:3, reengage:1. */
  id: string;
  subject: string;
  preview: string;
  blocks: ArmBlock[];
};

export type RenderContext = {
  subscriberId: string;
  firstName: string;
  unsubscribeUrl: string;
  /** A lábléc mondata: miért kapja a levelet. */
  footerText: string;
  /** Biztonsági megjegyzés a levél végén (gyakorlást tartalmazó leveleknél). */
  safety?: string;
  event?: ArmEvent | null;
  /** A tárgysor kiegészítése (például „(3. nap a 14-ből)”). */
  subjectSuffix?: string;
};

const LINK_STYLE = "color:#1c2520;text-decoration:underline;font-weight:bold";

export function eventLines(e: ArmEvent): string[] {
  const hm = (iso: string) => formatTime(iso).replace(/^0/, "");
  return [
    `Időpont: ${formatEventDate(e.startsAt)}, ${hm(e.startsAt)}${e.endsAt ? ` és ${hm(e.endsAt)} között` : ""}`,
    ...(e.location ? [`Helyszín: ${e.location}`] : []),
    ...(e.priceHuf ? [`Részvételi díj: ${formatHuf(e.priceHuf)}`] : []),
  ];
}

export function renderArmLetter(letter: ArmLetter, ctx: RenderContext) {
  const fill = (s: string) => s.replace(/\{név\}/g, ctx.firstName);
  const tok = (key: string) => ({ s: ctx.subscriberId, k: key, l: letter.id, ...(ctx.event ? { x: ctx.event.id } : {}) });
  const html: string[] = [];
  const text: string[] = [];
  const para = (inner: string) => `<p style="margin:0 0 16px">${inner}</p>`;
  const a = (href: string, label: string) => `<a href="${esc(href)}" style="${LINK_STYLE}">${esc(label)}</a>`;

  for (const b of letter.blocks) {
    if ("p" in b) {
      html.push(para(esc(fill(b.p)).replace(/\n/g, "<br>")));
      text.push(fill(b.p));
    } else if ("h" in b) {
      html.push(`<p style="margin:24px 0 8px;font-weight:bold;color:#1c2520">${esc(b.h)}</p>`);
      text.push(b.h.toUpperCase());
    } else if ("ul" in b || "ol" in b) {
      const items = "ul" in b ? b.ul : b.ol;
      const tag = "ul" in b ? "ul" : "ol";
      html.push(`<${tag} style="margin:0 0 16px;padding-left:22px">${items.map((i) => `<li style="margin:0 0 6px">${esc(fill(i))}</li>`).join("")}</${tag}>`);
      text.push(items.map((i, n) => `${"ul" in b ? "•" : `${n + 1}.`} ${fill(i)}`).join("\n"));
    } else if ("small" in b) {
      html.push(`<p style="margin:24px 0 0;font-size:13px;color:#4d544f">${esc(b.small)}</p>`);
      text.push(b.small);
    } else if ("ui" in b) {
      const link = b.link ? { href: trackedUrl({ ...tok(b.link.key), k: b.link.key }), label: b.link.label } : null;
      html.push(
        `<p style="margin:28px 0 0">Ui. ${esc(fill(b.ui))}${link ? ` ${a(link.href, link.label)}` : ""}</p>`,
      );
      text.push(`Ui. ${fill(b.ui)}${link ? `\n${link.label}\n${link.href}` : ""}`);
    } else if ("link" in b) {
      const href = trackedUrl({ ...tok(b.link.key), k: b.link.key });
      html.push(para(`${esc(fill(b.link.before ?? ""))}${a(href, b.link.label)}${esc(fill(b.link.after ?? ""))}`));
      text.push(`${fill(b.link.before ?? "")}${b.link.label}${fill(b.link.after ?? "")}\n${href}`);
    } else if ("choice" in b) {
      const opts = b.choice.options.map((o) => ({ label: o.label, href: trackedUrl({ ...tok(o.key), k: o.key }) }));
      html.push(`<ul style="margin:0 0 16px;padding-left:22px">${opts.map((o) => `<li style="margin:0 0 10px">${a(o.href, o.label)}</li>`).join("")}</ul>`);
      text.push(opts.map((o) => `• ${o.label}\n  ${o.href}`).join("\n"));
    } else if ("kerem" in b) {
      const href = keremUrl(tok(b.kerem.key));
      html.push(para(`${esc(fill(b.kerem.before ?? ""))}${a(href, b.kerem.label)}${esc(fill(b.kerem.after ?? ""))}`));
      text.push(`${fill(b.kerem.before ?? "")}${b.kerem.label}${fill(b.kerem.after ?? "")}\n${href}`);
    } else if ("event" in b) {
      if (ctx.event) {
        const lines = eventLines(ctx.event);
        const href = trackedUrl({ ...tok("esemeny"), k: "esemeny" });
        html.push(
          `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 16px"><tr><td bgcolor="#f1eee6" style="padding:14px 18px;background:#f1eee6;border-radius:8px">${lines
            .map((l) => `<p style="margin:0 0 6px">${esc(l)}</p>`)
            .join("")}<p style="margin:8px 0 0">${a(href, "Részletek és jelentkezés")}</p></td></tr></table>`,
        );
        text.push(`${lines.join("\n")}\nRészletek és jelentkezés: ${href}`);
      }
    }
  }
  if (ctx.safety) {
    html.push(`<p style="margin:28px 0 0;font-size:13px;color:#4d544f">${esc(ctx.safety)}</p>`);
    text.push(ctx.safety);
  }
  const body = emailShell(
    `${html.join("\n")}
<p style="margin:32px 0 0;color:#4d544f;font-size:13px">Kardos Bálint · akardosbalint.hu</p>
<p style="margin:12px 0 0;color:#4d544f;font-size:12px">${esc(ctx.footerText)} <a href="${esc(ctx.unsubscribeUrl)}" style="color:#4d544f">Leiratkozás</a></p>`,
    fill(letter.preview),
  );
  const plain = [...text, "", "Kardos Bálint · akardosbalint.hu", `${ctx.footerText} Leiratkozás: ${ctx.unsubscribeUrl}`].join("\n\n");
  const subject = `${fill(letter.subject)}${ctx.subjectSuffix ? ` ${ctx.subjectSuffix}` : ""}`;
  return { subject, html: body, text: plain };
}

/** A tiltott írásjelek ellenőrzése (tesztekhez és a tartalomellenőrző szkripthez): gondolatjel és változatai. */
export function styleViolations(letter: ArmLetter): string[] {
  const out: string[] = [];
  const texts: string[] = [letter.subject, letter.preview];
  for (const b of letter.blocks) {
    if ("p" in b) texts.push(b.p);
    else if ("h" in b) texts.push(b.h);
    else if ("ul" in b) texts.push(...b.ul);
    else if ("ol" in b) texts.push(...b.ol);
    else if ("small" in b) texts.push(b.small);
    else if ("ui" in b) texts.push(b.ui, b.link?.label ?? "");
    else if ("link" in b) texts.push(b.link.before ?? "", b.link.label, b.link.after ?? "");
    else if ("choice" in b) texts.push(...b.choice.options.map((o) => o.label));
    else if ("kerem" in b) texts.push(b.kerem.before ?? "", b.kerem.label, b.kerem.after ?? "");
  }
  for (const t of texts) {
    if (/[–—]/.test(t) || / - /.test(t)) out.push(`${letter.id}: gondolatjel: „${t.slice(0, 60)}…”`);
    if (/nemcsak\b.*\bhanem\b|nem csak\b.*\bhanem\b/i.test(t)) out.push(`${letter.id}: nemcsak…hanem: „${t.slice(0, 60)}…”`);
    if (/P\.S\./.test(t)) out.push(`${letter.id}: P.S. helyett Ui.`);
  }
  return out;
}
