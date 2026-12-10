/**
 * Elgépelt e-mail-domain felismerése (2026. december 10.): „gmial.com” → „gmail.com”.
 * Csak javaslatot ad, a címet magától soha nem írja át. Ismert domainnél nem szól.
 */
const DOMAINS = [
  "gmail.com", "googlemail.com", "freemail.hu", "citromail.hu", "indamail.hu", "vipmail.hu", "t-online.hu", "invitel.hu",
  "upcmail.hu", "digikabel.hu", "yahoo.com", "yahoo.co.uk", "hotmail.com", "hotmail.hu", "outlook.com", "outlook.hu",
  "live.com", "msn.com", "icloud.com", "me.com", "mac.com", "gmx.net", "gmx.de", "gmx.at", "web.de", "protonmail.com",
  "proton.me", "aol.com", "mail.com",
];
/** Gyakori, de távolsággal nehezen elkapható tévesztések. */
const FIXED: Record<string, string> = {
  "gmail.hu": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "freemail.com": "freemail.hu",
  "citromail.com": "citromail.hu",
  "hotmail.co": "hotmail.com",
  "yahoo.hu": "yahoo.com",
  "icloud.hu": "icloud.com",
};
const TLD_FIX: [RegExp, string][] = [
  [/\.(con|cpm|comm|vom|xom|co\.)$/, ".com"],
  [/\.(hh|huu|hy|ju|hi)$/, ".hu"],
  [/\.(nett|ner)$/, ".net"],
];

/** Damerau-Levenshtein (szomszédos betűcserével) távolság. */
function distance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** Ha a domain valószínűleg elgépelt, a javított teljes címet adja vissza; különben null. */
export function suggestEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  const at = email.lastIndexOf("@");
  if (at < 1 || at === email.length - 1) return null;
  const local = email.slice(0, at);
  let domain = email.slice(at + 1);
  if (DOMAINS.includes(domain)) return null;
  if (FIXED[domain]) return `${local}@${FIXED[domain]}`;
  for (const [re, tld] of TLD_FIX) domain = domain.replace(re, tld);
  if (DOMAINS.includes(domain)) return `${local}@${domain}`;
  if (FIXED[domain]) return `${local}@${FIXED[domain]}`;
  let best: string | null = null;
  let bestD = Infinity;
  for (const k of DOMAINS) {
    const dd = distance(domain, k);
    if (dd < bestD) {
      bestD = dd;
      best = k;
    }
  }
  // rövid domainnél csak egy, hosszabbnál legfeljebb két betű eltérés (különben valószínűleg egy valódi, más domain)
  const limit = domain.length <= 7 ? 1 : 2;
  return best && bestD > 0 && bestD <= limit ? `${local}@${best}` : null;
}
