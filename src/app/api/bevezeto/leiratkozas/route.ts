import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { resolvedSiteUrl } from "@/lib/site";

/** Egykattintásos leiratkozás a bevezetőről (RFC 8058): a levelezőprogram POST-tal hívja. */
export async function POST(req: NextRequest) {
  const token = z.string().uuid().safeParse(req.nextUrl.searchParams.get("t"));
  if (token.success) await createAdminClient().rpc("unsubscribe_intro", { p_token: token.data });
  return new NextResponse(null, { status: 200 });
}

/** Böngészőből megnyitva a leiratkozó oldalra visz (a linkellenőrzők ne iratkoztassanak le). */
export async function GET(req: NextRequest) {
  const url = new URL("/bevezeto/leiratkozas", resolvedSiteUrl());
  const t = req.nextUrl.searchParams.get("t");
  if (t) url.searchParams.set("t", t);
  return NextResponse.redirect(url);
}
