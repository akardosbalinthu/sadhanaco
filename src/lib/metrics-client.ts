/**
 * A sütimentes oldalmérés böngészőoldali része (2026. december 11.). Semmit nem tárol a böngészőben,
 * kivéve a tulajdonos saját kikapcsolását („?ne-merj=1”), amely csak a saját látogatásait hagyja ki.
 */
const OPT_OUT_KEY = "upaya-ne-merj";

export function measuringDisabled(): boolean {
  if (typeof window === "undefined") return true;
  if (window.location.hostname.startsWith("tarsasag.") || window.location.pathname.startsWith("/tarsasag")) return true;
  try {
    return window.localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

/** „?ne-merj=1”: ezen a böngészőn nem mérünk; „?ne-merj=0”: újra mérünk. */
export function applyOptOutParam() {
  try {
    const v = new URLSearchParams(window.location.search).get("ne-merj");
    if (v === "1") window.localStorage.setItem(OPT_OUT_KEY, "1");
    if (v === "0") window.localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    /* privát mód */
  }
}

export function sendMetric(payload: Record<string, unknown>) {
  if (measuringDisabled()) return;
  try {
    const body = JSON.stringify(payload);
    const ok = typeof navigator.sendBeacon === "function" && navigator.sendBeacon("/api/m", new Blob([body], { type: "text/plain" }));
    if (!ok) void fetch("/api/m", { method: "POST", body, keepalive: true, headers: { "content-type": "text/plain" } }).catch(() => {});
  } catch {
    /* a mérés soha nem akaszthatja meg az oldalt */
  }
}

/** Esemény a saját statisztikába (név: kisbetűs azonosító; címke: például a kattintott link vagy a keresett szó). */
export function sendEvent(name: string, label?: string, value?: number) {
  if (typeof window === "undefined") return;
  sendMetric({ t: "e", p: window.location.pathname, n: name, l: label, v: value });
}
