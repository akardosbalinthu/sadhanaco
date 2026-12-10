import Image from "next/image";
import Link from "next/link";
import { publicEnv } from "@/lib/env";
import { SITE } from "@/lib/site";
import { COMMUNITY } from "@/lib/community";
import { CompassDivider } from "@/components/ornaments";
import { ThemeToggle } from "@/components/theme";
import { ConsentSettingsButton } from "@/components/analytics";
import { MobileMenu } from "@/components/mobile-menu";
import { SiteSearch, SiteSearchRow } from "@/components/site-search";

// A menü (2026. december 10.): az első menüpont a Főoldal (Bálint kérése), a fizetős ajánlat saját menüpontot kapott. Az Élő események a főoldali út sorrendjében az Upāya Társaság előtt áll.
const nav = [
  { href: "/", label: "Főoldal" },
  { href: "/ingyenes", label: "Alapozó" },
  { href: "/tudastar", label: "Tudástár" },
  { href: "/elo-esemenyek", label: "Élő események" },
  { href: "/upaya-tarsasag", label: "Upāya Társaság" },
  { href: "/rolam", label: "Rólam" },
  { href: "/blog", label: "Blog" },
];

const navLink = "transition-colors duration-300 hover:text-gold-ink";

export function SiteHeader() {
  return (
    <header className="relative top-0 z-40 border-b border-gold/30 bg-paper/90 backdrop-blur-sm sm:sticky">
      {/* Telefonon egy sor: név, Skool gomb, témaváltó és hamburgermenü; gépen a menü is a sorban. */}
      <div className="site-header-inner mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 py-3 min-[380px]:px-6 sm:gap-x-6 sm:py-4">
        {/* Keskeny (320 px-es) kijelzőn kisebb név, hogy a felső sor ne törjön meg. */}
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-serif text-base text-forest min-[380px]:gap-2.5 min-[380px]:text-lg">
          {/* Az Upāya Társaság jele, a témához igazodva: világos módban zöld, sötétben krémszínű hullámokkal. */}
          {/* Csak a látható változat töltődik le: a rejtett (display: none) lusta betöltésű kép nem kerül letöltésre. */}
          <Image src="/images/brand/upaya-jel-vilagos.webp" alt="" width={240} height={130} loading="lazy" sizes="48px" className="logo-light h-6 w-auto" />
          <Image src="/images/brand/upaya-jel-sotet.webp" alt="" width={240} height={130} loading="lazy" sizes="48px" className="logo-dark h-6 w-auto" />
          {SITE.name}
        </Link>
        {/* Az Upāya Társaság menüpontja: a Skool-közösségre visz; amíg nincs link, a kezdőlap tagsági részére. */}
        <div className="flex items-center gap-2 lg:order-3 lg:gap-3">
          <a
            href={COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag"}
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
          {/* 380 px alatt a témaváltó a hamburgermenüben van, hogy a felső sor ne törjön meg. */}
          <SiteSearch buttonClassName="hidden min-[380px]:inline-flex" />
          <div className="hidden min-[380px]:block">
            <ThemeToggle />
          </div>
          <MobileMenu items={nav} extra={<ThemeToggle />} search={<SiteSearchRow />} />
        </div>
        <nav
          aria-label="Fő menü"
          className="hidden items-center gap-x-1 text-sm text-ink-soft lg:order-2 lg:ml-auto lg:flex"
        >
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={`${navLink} inline-flex min-h-11 items-center whitespace-nowrap px-2`}>
              {item.label}
            </Link>
          ))}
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
      <div className="footer-links mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-ink-soft">
        <div className="max-w-sm space-y-3">
          <p className="text-xs uppercase leading-relaxed tracking-[0.18em] text-gold-ink">Upāya Társaság · Jelenlét, Tudatosság, Szabadság</p>
          <p className="text-xs leading-relaxed">
            Az Upāya Társaság életmód- és stresszkezelési közösség; nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-0">
          <a href={COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag"} className={navLink} data-umami-event="skool-lablec">
            Upāya Társaság a Skoolon
          </a>
          <a href={`mailto:${SITE.email}`} className={navLink}>
            {SITE.email}
          </a>
          {/* Abszolút címek: a tarsasag. aldomainről is a fő oldalra vigyenek. A tartalmi oldalak a belső linkelést is erősítik. */}
          {[
            ["/upaya-tarsasag", "Az Upāya Társaság"],
            ["/rolam", "Rólam"],
            ["/elo-esemenyek", "Élő események"],
            ["/ingyenes", "Ingyenes bevezető"],
            ["/tudastar", "Tudástár"],
            ["/blog", "Blog"],
            ["/asanak", "Az Ászanák Enciklopédiája"],
            ["/legzestechnikak", "A Légzéstechnikák Enciklopédiája"],
            ["/meditaciok", "A Meditációk Enciklopédiája"],
            ["/mantrak", "A Mantrák Enciklopédiája"],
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
        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-0">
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
