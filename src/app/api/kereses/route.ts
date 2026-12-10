import { NextResponse } from "next/server";
import { knowledgeItems } from "@/lib/knowledge-index";

/**
 * A fejléc keresőjének indexe (2026. december 10.): a négy enciklopédia tételei, buildkor egyszer elkészítve.
 * A kereső csak megnyitáskor tölti le, így az oldalak betöltését nem lassítja.
 */
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(knowledgeItems(), { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
