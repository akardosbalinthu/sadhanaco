import Link from "next/link";
import { GildedCard, PageHeader, linkClass } from "@/components/ornaments";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatEventDate } from "@/lib/site";
import { TESTIMONIAL_NOTE, TESTIMONIAL_OPTIONS, feedbackQuestions, verifyFeedbackToken } from "@/lib/event-feedback";
import { FeedbackForm } from "./form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Visszajelzés · Kardos Bálint", robots: { index: false, follow: false } };

/** Visszajelzés a Meditációs Est és a Tréning után; a link a másnapi köszönőlevélben érkezik. */
export default async function FeedbackPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const id = verifyFeedbackToken(token);
  const { data } = id ? await createAdminClient().rpc("event_feedback_context", { p_registration: id }) : { data: null };
  const ctx = data?.[0];

  if (!ctx) {
    return (
      <main className="py-16">
        <PageHeader title={id ? "Ez a visszajelzési link már lejárt." : "Ez a link nem érvényes."}>
          <p>
            {id
              ? "A visszajelzést az alkalom után 90 napig lehet kitölteni. Ha szeretnél írni, válaszolj nyugodtan a levelemre."
              : "Lehet, hogy a link sérülten érkezett. Nyisd meg újra a levélből, vagy válaszolj a levelemre."}
          </p>
        </PageHeader>
        <p className="mt-8">
          <Link href="/" className={linkClass}>
            Vissza a főoldalra
          </Link>
        </p>
      </main>
    );
  }

  const kind = ctx.event_kind === "kepzes" ? "kepzes" : "nyilt_est";
  const q = feedbackQuestions(kind);
  return (
    <main className="py-16">
      <PageHeader title={`Kedves ${ctx.first_name}, hogy érezted magad?`}>
        <p>
          {kind === "kepzes" ? "A Tréning" : "A Meditációs Est"}: {ctx.title}, {formatEventDate(ctx.starts_at)}.
        </p>
        <p>
          Öt rövid kérdés, két perc az egész. A válaszaidból tanulok, hogy a következő alkalom még jobb legyen.
          {ctx.submitted_at ? " Már kitöltötted; ha szeretnéd, itt módosíthatod a válaszaidat." : ""}
        </p>
      </PageHeader>
      <GildedCard className="mt-10 max-w-2xl p-6 sm:p-8">
        <FeedbackForm
          token={token}
          scores={q.scores}
          liked={q.liked}
          improve={q.improve}
          testimonialOptions={TESTIMONIAL_OPTIONS}
          testimonialNote={TESTIMONIAL_NOTE}
          initial={ctx}
        />
      </GildedCard>
    </main>
  );
}
