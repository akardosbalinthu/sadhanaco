"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { back, requireAdmin } from "@/lib/admin";
import { sendFollowupLetter, sendFollowupTest } from "@/lib/followup";
import { SITE, tp } from "@/lib/site";

const uuid = z.string().uuid();
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

const fields = z
  .object({
    subject: z.string().min(1, "Adj tárgyat a levélnek.").max(200, "A tárgy legfeljebb 200 karakter."),
    body: z.string().min(1, "A levél szövege üres.").max(20000, "A levél legfeljebb 20 000 karakter."),
    button_label: z.string().max(80, "A gomb felirata legfeljebb 80 karakter."),
    button_href: z.string().max(1000),
    only_finished: z.boolean(),
    tag: z.string().regex(/^((src|int|hr|engaged|status):[a-z0-9_-]{1,60})?$/, "Ismeretlen tag."),
  })
  .refine((v) => !v.button_href || /^https:\/\/\S+$/.test(v.button_href), { message: "A gomb linkje https:// kezdetű, teljes cím legyen." })
  .refine((v) => !v.button_label === !v.button_href, { message: "A gombhoz felirat és link is kell (vagy egyik sem)." });

function read(fd: FormData) {
  return fields.safeParse({
    subject: str(fd, "subject"),
    body: String(fd.get("body") ?? "").replace(/\r\n/g, "\n").trim(),
    button_label: str(fd, "button_label"),
    button_href: str(fd, "button_href"),
    only_finished: fd.get("only_finished") === "on",
    tag: str(fd, "tag"),
  });
}

const refresh = () => revalidatePath(tp("/admin/levelek"), "layout");

export async function createLetter(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const p = read(formData);
  if (!p.success) back("/levelek", { hiba: p.error.issues[0]?.message ?? "Hibás adatok." });
  const { data, error } = await supabase
    .from("followup_letters")
    .insert({
      subject: p.data.subject,
      body: p.data.body,
      button_label: p.data.button_label || null,
      button_href: p.data.button_href || null,
      only_finished: p.data.only_finished,
      tag: p.data.tag || null,
      created_by: user.id,
    })
    .select("id")
    .single();
  if (error) back("/levelek", { hiba: error.message });
  refresh();
  back(`/levelek/${data.id}`, { ok: "A piszkozat elkészült. Nézd meg az előnézetet, küldj magadnak próbalevelet, aztán küldd ki." });
}

async function unsent(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], id: string) {
  const { data } = await supabase.from("followup_letters").select("*").eq("id", id).maybeSingle();
  if (!data) back("/levelek", { hiba: "A levél nem található." });
  return data;
}

export async function saveLetter(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/levelek", { hiba: "Ismeretlen levél." });
  const path = `/levelek/${id.data}`;
  const letter = await unsent(supabase, id.data);
  if (letter.sending_at) back(path, { hiba: "A kiküldés már elindult, a levél nem módosítható." });
  const p = read(formData);
  if (!p.success) back(path, { hiba: p.error.issues[0]?.message ?? "Hibás adatok." });
  const { error } = await supabase
    .from("followup_letters")
    .update({
      subject: p.data.subject,
      body: p.data.body,
      button_label: p.data.button_label || null,
      button_href: p.data.button_href || null,
      only_finished: p.data.only_finished,
      tag: p.data.tag || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id.data)
    .is("sending_at", null);
  if (error) back(path, { hiba: error.message });
  refresh();
  back(path, { ok: "Elmentve." });
}

export async function deleteLetter(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/levelek", { hiba: "Ismeretlen levél." });
  const letter = await unsent(supabase, id.data);
  if (letter.sending_at) back(`/levelek/${id.data}`, { hiba: "Kiküldött levél nem törölhető." });
  const { error } = await supabase.from("followup_letters").delete().eq("id", id.data).is("sending_at", null);
  if (error) back(`/levelek/${id.data}`, { hiba: error.message });
  refresh();
  back("/levelek", { ok: "A piszkozat törölve." });
}

export async function sendTest(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/levelek", { hiba: "Ismeretlen levél." });
  const letter = await unsent(supabase, id.data);
  const ok = await sendFollowupTest(letter, SITE.adminEmail);
  back(`/levelek/${id.data}`, ok ? { ok: "A próbalevél elment a saját címedre." } : { hiba: "A próbalevél nem ment ki. Próbáld újra később." });
}

export async function sendLetter(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/levelek", { hiba: "Ismeretlen levél." });
  const path = `/levelek/${id.data}`;
  if (formData.get("confirm") !== "on") back(path, { hiba: "A kiküldéshez jelöld be, hogy átnézted a levelet." });
  const letter = await unsent(supabase, id.data);
  if (letter.sent_at) back(path, { hiba: "Ez a levél már kiment." });

  await supabase
    .from("followup_letters")
    .update({ sending_at: letter.sending_at ?? new Date().toISOString() })
    .eq("id", id.data);

  let result: { sent: number; failed: number };
  try {
    result = await sendFollowupLetter(letter);
  } catch (e) {
    refresh();
    back(path, { hiba: `A kiküldés megszakadt: ${e instanceof Error ? e.message : "ismeretlen hiba"}. Az újabb „Kiküldés” a maradéknak küld.` });
  }

  const { count } = await supabase
    .from("followup_sends")
    .select("subscriber_id", { count: "exact", head: true })
    .eq("letter_id", id.data)
    .not("sent_at", "is", null);
  const done = result.failed === 0;
  await supabase
    .from("followup_letters")
    .update({
      recipients: count ?? 0,
      sent_count: count ?? 0,
      failed_count: done ? 0 : letter.failed_count + result.failed,
      sent_at: done ? new Date().toISOString() : null,
    })
    .eq("id", id.data);
  refresh();
  if (!done) back(path, { hiba: `${result.sent} címzettnek kiment, ${result.failed} címzettnek nem. Próbáld újra: az újabb „Kiküldés” csak a maradéknak küld.` });
  back(path, { ok: result.sent === 0 ? "Nem volt kinek küldeni." : `A levél kiment ${result.sent} címzettnek.` });
}
