import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { adminCsp, newNonce } from "@/lib/csp";

/** Az admin aldomain belső (átírt) útvonalai közül ezek érhetők el belépés nélkül. */
const PUBLIC_TARSASAG_PATHS = ["/tarsasag/belepes", "/tarsasag/auth", "/tarsasag/robots.txt"];

function isPublicTarsasagPath(pathname: string) {
  return PUBLIC_TARSASAG_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/**
 * Supabase munkamenet frissítése a Társaság oldalain, és a védett oldalakról
 * a belépési oldalra irányítás. Ez csak kényelmi réteg: a tényleges
 * jogosultság-ellenőrzés mindig szerveroldalon és RLS-sel történik.
 *
 * @param internalPath  a belső útvonal (/tarsasag/...), aldomainről érkező kérésnél már átírva
 * @param rewriteTo     ha meg van adva, a választ erre az URL-re írjuk át (aldomain)
 * @param basePath      a böngésző felé használt előtag ("" aldomainen, "/tarsasag" helyben)
 */
export async function updateSession(
  request: NextRequest,
  internalPath: string,
  basePath: string,
  rewriteTo?: URL,
) {
  // Kikényszerített, nonce-alapú CSP az admin felületen (biztonsági audit M-1, 2026. december 15.).
  // A Next.js a kérés `content-security-policy` fejlécéből olvassa ki a nonce-ot, és a saját szkriptjeire ráteszi.
  const csp = await adminCsp(newNonce());
  const withCsp = <T extends NextResponse>(res: T): T => {
    res.headers.set("Content-Security-Policy", csp);
    return res;
  };
  const makeResponse = () => {
    // Minden híváskor frissen, mert a munkamenet-sütik frissítése a kérés fejléceit is módosítja.
    const headers = new Headers(request.headers);
    headers.set("content-security-policy", csp);
    return withCsp(rewriteTo ? NextResponse.rewrite(rewriteTo, { request: { headers } }) : NextResponse.next({ request: { headers } }));
  };
  let response = makeResponse();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = makeResponse();
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Fontos: a createServerClient és a getUser között ne fusson más logika.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isPublicTarsasagPath(internalPath)) {
    const url = request.nextUrl.clone();
    url.pathname = `${basePath}/belepes`;
    url.search = "";
    url.searchParams.set("tovabb", request.nextUrl.pathname);
    return withCsp(NextResponse.redirect(url));
  }

  return response;
}
