import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe";
import { sendEmail } from "@/lib/email";
import type { WebhookDeps } from "./webhook";
import { SITE } from "@/lib/site";
import { revalidatePath } from "next/cache";
import { finalizeOpenEveningBooking } from "@/lib/open-evening-booking";

export function liveWebhookDeps(): WebhookDeps {
  const stripe = getStripe();
  const admin = createAdminClient();
  return {
    admin,
    async finalizeOpenEvening(registrationId) {
      await finalizeOpenEveningBooking(admin, registrationId);
      // Az eseményoldalak gyorsítótárazottak: a fizetés után a betelt állapot azonnal látsszon.
      try {
        revalidatePath("/elo-esemenyek");
        revalidatePath("/nyilt-estek/[id]", "page");
        revalidatePath("/elo-esemenyek/trening/[id]", "page");
      } catch {
        /* teszt vagy kérésen kívüli futás */
      }
    },
    async paymentIntentMetadata(id) {
      const pi = await stripe.paymentIntents.retrieve(id);
      return (pi.metadata ?? {}) as Record<string, string>;
    },
    async notifyAdmin(subject, paragraphs) {
      await sendEmail(SITE.adminEmail, subject, paragraphs, undefined, undefined, { category: "admin" });
    },
  };
}
