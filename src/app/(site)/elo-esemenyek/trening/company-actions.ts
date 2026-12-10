"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { resolvedTarsasagUrl, SITE } from "@/lib/site";

export type CompanyInquiryState = { status: "idle" } | { status: "error"; message: string } | { status: "done" };

const LOCATIONS = ["nalunk", "kulso", "online"] as const;
const TIMINGS = ["1_honapon_belul", "1_3_honap", "3_6_honap", "kesobb", "nem_tudom"] as const;
const LOCATION_LABEL: Record<(typeof LOCATIONS)[number], string> = { nalunk: "nálunk", kulso: "külső helyszínen", online: "online" };
const TIMING_LABEL: Record<(typeof TIMINGS)[number], string> = {
  "1_honapon_belul": "1 hónapon belül",
  "1_3_honap": "1-3 hónap",
  "3_6_honap": "3-6 hónap",
  kesobb: "később",
  nem_tudom: "még nem tudom",
};

const schema = z.object({
  companyName: z.string().trim().min(2).max(200),
  city: z.string().trim().min(2).max(120),
  companySize: z.coerce.number().int().min(1).max(1000000),
  participants: z.coerce.number().int().min(1).max(100000).optional(),
  contactName: z.string().trim().min(2).max(120),
  contactRole: z.string().trim().max(120).optional(),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().max(40).optional(),
  location: z.enum(LOCATIONS),
  timing: z.enum(TIMINGS),
  goal: z.string().trim().min(3).max(4000),
  privacy: z.literal("on"),
});

const MESSAGES: Record<string, string> = {
  companyName: "Kérlek, add meg a cég nevét.",
  city: "Kérlek, add meg a székhely vagy a telephely városát.",
  companySize: "Kérlek, add meg nagyjából, hány fős a cég.",
  participants: "A résztvevők száma csak szám lehet.",
  contactName: "Kérlek, add meg a neved.",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  location: "Kérlek, válaszd ki, hol tartsuk a tréninget.",
  timing: "Kérlek, válaszd ki, mikorra terveznétek.",
  goal: "Kérlek, írd meg röviden, mit szeretnétek elérni.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
};

/** Céges ajánlatkérés a „Bevezetés a Jelenlétbe” tréningre: mentés az adatbázisba (business_inquiries) és értesítő levél Bálintnak. */
export async function submitCompanyInquiry(_prev: CompanyInquiryState, fd: FormData): Promise<CompanyInquiryState> {
  if (typeof fd.get("website") === "string" && (fd.get("website") as string).length > 0) return { status: "done" };
  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse(Object.fromEntries(Object.keys(schema.shape).map((k) => [k, str(k)])));
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;
  const { data, error } = await createAdminClient().rpc("submit_business_inquiry", {
    p_company_name: d.companyName,
    p_hq_city: d.city,
    p_company_size: d.companySize,
    p_participants: d.participants ?? (null as unknown as number),
    p_contact_name: d.contactName,
    p_contact_role: d.contactRole ?? "",
    p_email: d.email,
    p_phone: d.phone ?? "",
    p_goal: d.goal,
    p_formats: ["treningnap"],
    p_locations: [d.location],
    p_timing: d.timing,
    p_budget: "",
    p_privacy_consent: true,
  });
  if (error || !data) {
    console.error("Céges ajánlatkérés mentése nem sikerült", error);
    return { status: "error", message: `Most nem sikerült elküldeni. Kérlek, próbáld újra, vagy írj nekem: ${SITE.email}` };
  }
  const admin = resolvedTarsasagUrl().replace(/\/$/, "");
  await sendEmail(
    SITE.adminEmail,
    `Céges ajánlatkérés: ${d.companyName} (Bevezetés a Jelenlétbe)`,
    [
      "Új céges ajánlatkérés érkezett a „Bevezetés a Jelenlétbe” tréningre.",
      `Cég: ${d.companyName}, ${d.city}, kb. ${d.companySize} fő${d.participants ? `; résztvevők: kb. ${d.participants} fő` : ""}`,
      `Kapcsolattartó: ${d.contactName}${d.contactRole ? ` (${d.contactRole})` : ""}, ${d.email}${d.phone ? `, ${d.phone}` : ""}`,
      `Helyszín: ${LOCATION_LABEL[d.location]}; időzítés: ${TIMING_LABEL[d.timing]}`,
      `Amit elérnének: ${d.goal}`,
    ],
    { href: `${admin}/admin/esemenyek#ajanlatkeresek`, label: "Ajánlatkérések az admin felületen" },
    undefined,
    { replyTo: d.email },
  ).catch((e) => console.error("Céges ajánlatkérés értesítő nem ment ki", e));
  return { status: "done" };
}
