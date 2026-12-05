
/** A céges ajánlatkérő űrlap választási lehetőségei — csak itt szerepelnek. */
export const FORMATS = [
  { value: "treningnap", label: "Tréningnap" },
  { value: "tobbalkalmas", label: "Többalkalmas program" },
  { value: "eloadas", label: "Előadás" },
  { value: "vezetoi_egyeni", label: "Egyéni program vezetőknek" },
  { value: "egyeb", label: "Egyéb" },
] as const;

export const LOCATIONS = [
  { value: "nalunk", label: "Nálunk, a cégnél" },
  { value: "kulso", label: "Külső helyszínen" },
  { value: "online", label: "Online" },
] as const;

export const TIMINGS = [
  { value: "1_honapon_belul", label: "Egy hónapon belül" },
  { value: "1_3_honap", label: "1–3 hónapon belül" },
  { value: "3_6_honap", label: "3–6 hónapon belül" },
  { value: "kesobb", label: "Később" },
  { value: "nem_tudom", label: "Még nem tudjuk" },
] as const;

export const BUDGETS = [
  { value: "500e_alatt", label: "500 ezer Ft alatt" },
  { value: "500e_1_5m", label: "0,5–1,5 millió Ft" },
  { value: "1_5m_felett", label: "1,5 millió Ft fölött" },
  { value: "meg_nincs", label: "Még nincs keret" },
] as const;

export const INQUIRY_STATUS_LABEL: Record<string, string> = {
  uj: "Új",
  folyamatban: "Folyamatban",
  ajanlat_kiment: "Ajánlat elküldve",
  megnyert: "Megállapodtunk",
  nem_lett: "Nem lett belőle munka",
};

const labelOf = (list: readonly { value: string; label: string }[]) =>
  Object.fromEntries(list.map((o) => [o.value, o.label])) as Record<string, string>;
export const FORMAT_LABEL = labelOf(FORMATS);
export const LOCATION_LABEL = labelOf(LOCATIONS);
export const TIMING_LABEL = labelOf(TIMINGS);
export const BUDGET_LABEL = labelOf(BUDGETS);

