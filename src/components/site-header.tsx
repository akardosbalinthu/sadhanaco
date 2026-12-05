import Image from "next/image";
import Link from "next/link";
import { publicEnv } from "@/lib/env";
import { SITE } from "@/lib/site";
import { COMMUNITY } from "@/lib/community";
import { CompassDivider } from "@/components/ornaments";
import { ThemeToggle } from "@/components/theme";
import { ConsentSettingsButton } from "@/components/analytics";

const nav = [
  { href: "/", label: "Kezdőlap" },
  { href: "/rolam", label: "Rólam" },
  { href: "/nyilt-estek", label: "Nyílt Estek" },
  { href: "/ingyenes", label: "Ingyenes" },
];

const navLink = "transition-colors duration-300 hover:text-gold-ink";

export function SiteHeader() {
  return (
    <header className="top-0 z-40 border-b border-gold/30 bg-paper/90 backdrop-blur-sm sm:sticky">
      <div className="site-header-inner mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5">
        <Link href="/" className="inline-flex items-center gap-2.5 font-serif text-lg text-forest">
          {/* Az Upāya Társaság jele. */}
          {/* Világos módban zöld hullámokkal, sötét módban az eredeti krémszínűvel. */}
          <Image src="/images/brand/upaya-jel-vilagos.webp" alt="" width={240} height={130} priority className="logo-light h-6 w-auto" />
          <Image src="/images/brand/upaya-jel-sotet.webp" alt="" width={240} height={130} priority className="logo-dark h-6 w-auto" />
          {SITE.name}
        </Link>
        {/* Mobilon a témaváltó a név mellett áll, hogy a menü egy sorban elférjen. */}
        <div className="sm:hidden">
          <ThemeToggle />
        </div>
        <nav className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-ink-soft sm:w-auto sm:justify-start sm:gap-x-5">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={navLink}>
              {item.label}
            </Link>
          ))}
          {/* Telefonon az egész menü középre igazított; a Skool gomb 420 px alatt saját sorba kerül, 420 px-től a menüpontok mellé. */}
          {/* Az Upāya Társaság menüpontja: a Skool-közösségre visz; amíg nincs link, a kezdőlap tagsági részére. */}
          <div className="flex w-full justify-center min-[420px]:w-auto">
            <a
              href={COMMUNITY.skoolUrl ?? "/#tagsag"}
              {...(COMMUNITY.skoolUrl ? { target: "_blank", rel: "noopener" } : {})}
              aria-label="Az Upāya Társaság közössége a Skoolon"
              data-umami-event="skool-fejlec"
              className="rounded-md border border-line bg-white px-3 py-0.5 font-sans text-lg font-extrabold lowercase leading-tight tracking-tight transition-colors duration-300 hover:border-gold"
            >
              {/* A Skool színes betűi, ahogy a platform saját logóján. */}
              <span aria-hidden>
                <span style={{ color: "#272B8F" }}>s</span>
                <span style={{ color: "#D44B37" }}>k</span>
                <span style={{ color: "#E2B05F" }}>o</span>
                <span style={{ color: "#6BB4EB" }}>o</span>
                <span style={{ color: "#C85640" }}>l</span>
              </span>
            </a>
          </div>
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}


/** Egyszerű vonalas ikonok (a lucide-react már nem tartalmaz márkaikonokat). */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" strokeLinejoin="round" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24">
      <div className="mx-auto max-w-5xl px-6">
        <CompassDivider />
      </div>
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-ink-soft">
        <div className="max-w-sm space-y-3">
          <p className="text-xs uppercase leading-relaxed tracking-[0.18em] text-gold-ink">Upāya Társaság · Jelenlét, Tudatosság, Szabadság</p>
          <p className="text-xs leading-relaxed">
            Az Upāya Társaság életmód- és stresszkezelési közösség; nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={COMMUNITY.skoolUrl ?? "/#tagsag"} className={navLink} data-umami-event="skool-lablec">
            Upāya Társaság a Skoolon
          </a>
          <a href={`mailto:${SITE.email}`} className={navLink}>
            {SITE.email}
          </a>
          {/* Abszolút címek: a tarsasag. aldomainről is a fő oldal jogi oldalaira vigyenek. */}
          {[
            ["/aszf", "ÁSZF"],
            ["/adatkezeles", "Adatkezelés"],
            ["/impresszum", "Impresszum"],
          ].map(([path, label]) => (
            <a key={path} href={`${publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")}${path}`} className={navLink}>
              {label}
            </a>
          ))}
          <ConsentSettingsButton className={navLink} />
        </div>
        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-xs uppercase tracking-[0.16em] text-gold-ink">Kövess</span>
          <a href={SITE.social.facebook} target="_blank" rel="noopener" className={`${navLink} inline-flex items-center gap-1.5`} data-umami-event="facebook">
            <FacebookIcon /> Upāya Társaság
          </a>
          <a href={SITE.social.instagram} target="_blank" rel="noopener" className={`${navLink} inline-flex items-center gap-1.5`} data-umami-event="instagram-upaya">
            <InstagramIcon /> @upayatarsasag
          </a>
          <a href={SITE.social.instagramBalint} target="_blank" rel="noopener" className={`${navLink} inline-flex items-center gap-1.5`} data-umami-event="instagram-balint">
            <InstagramIcon /> @akardosbalint
          </a>
        </div>
      </div>
    </footer>
  );
}
