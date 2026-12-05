import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendBulk, type BulkMessage } from "@/lib/email";
import { renderIntroLetter } from "@/lib/intro-letters";
import { resolvedSiteUrl } from "@/lib/site";

export type IntroDue = { id: string; email: string; first_name: string; step: number; unsubscribe_token: string };

const site = () => resolvedSiteUrl().replace(/\/$/, "");

/** A bevezető leveleinek kiküldése; a sikertelen csomag lépései visszaállnak, és a következő futáskor újra mennek. */
export async function sendIntroLetters(items: IntroDue[]) {
  const admin = createAdminClient();
  let sent = 0;
  let failed = 0;
  for (let i = 0; i < items.length; i += 100) {
    const chunk = items.slice(i, i + 100);
    const messages: BulkMessage[] = chunk.map((it) => {
      const page = `${site()}/bevezeto/leiratkozas?t=${it.unsubscribe_token}`;
      const oneClick = `${site()}/api/bevezeto/leiratkozas?t=${it.unsubscribe_token}`;
      const { subject, html, text } = renderIntroLetter(it.step, it.first_name, page);
      return {
        to: it.email,
        subject,
        html,
        text,
        headers: { "List-Unsubscribe": `<${oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      };
    });
    const r = await sendBulk(messages);
    if (r.failed > 0) {
      failed += chunk.length;
      await Promise.all(chunk.map((it) => admin.rpc("intro_retry", { p_id: it.id, p_step: it.step })));
    } else {
      sent += chunk.length;
    }
  }
  return { sent, failed };
}
