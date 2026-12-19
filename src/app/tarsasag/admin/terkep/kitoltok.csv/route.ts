import { allRows } from "@/lib/all-rows";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const TZ = "Europe/Budapest";
const fmt = new Intl.DateTimeFormat("hu-HU", {
  timeZone: TZ,
  dateStyle: "short",
  timeStyle: "short",
});

/** CSV-cella: pontosvessző-elválasztás (magyar Excel), idézőjelezés, képletbefecskendezés ellen védve. */
function cell(v: string | number | null | undefined) {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Az Életmód-térkép részletes eredményét kérők listája CSV-ben (csak admin). */
export async function GET() {
  const supabase = await createClient();
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) return new NextResponse("Nem található.", { status: 404 });

  const { data } = await allRows((a, b) =>
    supabase
      .from("compass_requests")
      .select(
        "first_name, email, intro_requested, request_count, created_at, last_requested_at",
      )
      .order("last_requested_at", { ascending: false })
      .order("email")
      .range(a, b),
  );

  const header = [
    "Keresztnév",
    "E-mail",
    "Bevezetőt kérte",
    "Kérések",
    "Első kérés",
    "Utolsó kérés",
  ];
  const rows = (data ?? []).map((r) => [
    r.first_name,
    r.email,
    r.intro_requested ? "igen" : "",
    r.request_count,
    fmt.format(new Date(r.created_at)),
    fmt.format(new Date(r.last_requested_at)),
  ]);

  const csv =
    "﻿" +
    [header, ...rows].map((row) => row.map(cell).join(";")).join("\r\n") +
    "\r\n";
  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: TZ }).format(
    new Date(),
  );
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="terkep-${day}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
