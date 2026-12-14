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

// A menü (2026. december 10.): az első menüpont a Főoldal (Bálint kérése), a fizetős ajánlat saját menüpontot kapott. Az Élő események a főoldali út sorrendjében az Upāya Társaság előtt áll. 2026. december 12. (Bálint kérése): a fejléc Skool-gombja lekerült, az Upāya Társaság menüpontja „Rendszeres gyakorlás”. Ugyanaznap: „Az út” a Főoldal után. 2026. december 14. (Bálint kérése): az utolsó menüpont a Kapcsolatfelvétel.
const nav = [
  { href: "/", label: "Főoldal" },
  { href: "/ut", label: "Az út" },
  { href: "/ingyenes", label: "Ingyenes alapozó" },
  { href: "/tudastar", label: "Tudástár" },
  { href: "/elo-esemenyek", label: "Élő események" },
  { href: "/upaya-tarsasag", label: "Rendszeres gyakorlás" },
  { href: "/rolam", label: "Rólam" },
  { href: "/blog", label: "Blog" },
  { href: "/kapcsolat", label: "Kapcsolatfelvétel" },
];

const navLink = "transition-colors duration-300 hover:text-gold-ink";

const FOOTER_GROUPS: { title: string; links: [string, string][] }[] = [
  {
    title: "Lehetőségek",
    links: [
      ["/ut", "Az út"],
      ["/ingyenes", "Ingyenes alapozó"],
      ["/elo-esemenyek", "Élő események"],
      ["/upaya-tarsasag", "Rendszeres gyakorlás"],
      ["/rolam", "Rólam"],
      ["/blog", "Blog"],
    ],
  },
  {
    title: "Ingyenes eszközök",
    links: [
      ["/eletmod-terkep", "Életmód-térkép"],
      ["/asanak/tervezo", "Ászana-gyakorlástervező"],
      ["/tudastar/napi-osszeallitas", "Napi összeállítás"],
      ["/tudastar/segitseg", "Mikor kérj segítséget?"],
    ],
  },
  {
    title: "Tudástár",
    links: [
      ["/tudastar", "Tudástár"],
      ["/asanak", "Az Ászanák Gyűjteménye"],
      ["/legzestechnikak", "A Légzéstechnikák Gyűjteménye"],
      ["/meditaciok", "A Meditációk Gyűjteménye"],
      ["/mantrak", "A Mantrák Gyűjteménye"],
      ["/fogalomtar", "Fogalomtár"],
      ["/kutatastar", "Kutatástár"],
      ["/eletmodorvoslas", "Az életmódorvoslás hat pillére"],
      ["/klasszikus-szovegek", "Klasszikus szövegek"],
    ],
  },
  {
    title: "Jogi és kapcsolat",
    links: [
      ["/kapcsolat", "Kapcsolatfelvétel"],
      ["/sajto", "Sajtó és együttműködés"],
      ["/aszf", "ÁSZF"],
      ["/adatkezeles", "Adatkezelés"],
      ["/impresszum", "Impresszum"],
    ],
  },
];

export function SiteHeader() {
  return (
    <header className="relative top-0 z-40 border-b border-gold/30 bg-paper/90 backdrop-blur-sm sm:sticky">
      {/* Ugrás a tartalomra (WCAG 2.4.1, audit, 5. kör): csak billentyűzetes fókuszra látszik, a menüt átugorva a tartalomra visz. */}
      <a
        href="#tartalom"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-forest focus:px-4 focus:text-sm focus:text-paper focus:shadow-lg"
      >
        Ugrás a tartalomra
      </a>
      {/* Telefonon egy sor: név, kereső, témaváltó és hamburgermenü; gépen a menü is a sorban. */}
      <div className="site-header-inner mx-auto flex max-w-5xl xl:max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 py-3 min-[380px]:px-6 sm:gap-x-6 sm:py-4">
        {/* Keskeny (320 px-es) kijelzőn kisebb név, hogy a felső sor ne törjön meg. */}
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-serif text-base text-forest min-[380px]:gap-2.5 min-[380px]:text-lg">
          {/* Az Upāya Társaság jele, a témához igazodva: világos módban zöld, sötétben krémszínű hullámokkal. */}
          {/* A világos (alapértelmezett) jel azonnal töltődik, mert a hajtás felett van; a sötét változat lusta, így világos módban le sem töltődik. */}
          <Image src="/images/brand/upaya-jel-vilagos.webp" alt="" width={240} height={130} loading="eager" sizes="48px" className="logo-light h-6 w-auto" />
          <Image src="/images/brand/upaya-jel-sotet.webp" alt="" width={240} height={130} loading="lazy" sizes="48px" className="logo-dark h-6 w-auto" />
          {SITE.name}
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2 lg:order-3 lg:gap-2 xl:gap-3">
          {/* Telefonon a témaváltó a hamburgermenüben van, hogy a felső sor ne törjön meg. */}
          <SiteSearch buttonClassName="hidden min-[380px]:inline-flex" />
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <MobileMenu items={nav} extra={<ThemeToggle />} search={<SiteSearchRow />} />
        </div>
        <nav
          aria-label="Fő menü"
          className="hidden items-center gap-x-0 text-[12.5px] text-ink-soft lg:order-2 lg:ml-auto lg:flex xl:text-sm"
        >
          {nav.map((item) => (
            // Előtöltés csak a főoldalra: a nagy listaoldalak (Tudástár, blog) előtöltése oldalanként több száz KB-ot töltene le feleslegesen (audit, 5. kör).
            <Link key={item.href} href={item.href} prefetch={item.href === "/" ? undefined : false} className={`${navLink} inline-flex min-h-11 items-center whitespace-nowrap px-[3px] xl:px-1.5`}>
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
          <p className="text-xs uppercase leading-relaxed tracking-[0.18em] text-gold-ink">Upāya Társaság · Út a Belső Szabadságig</p>
          <p className="text-xs leading-relaxed">
            Az Upāya Társaság életmód- és stresszkezelési közösség; nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt.
          </p>
        </div>
        {/* Csoportosított lábléc (2026. december 14.): lehetőségek, ingyenes eszközök, Tudástár, jogi. A címkék a menüvel egyeznek. Abszolút címek: a tarsasag. aldomainről is a fő oldalra vigyenek. */}
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">{group.title}</p>
              <ul className="mt-1">
                {group.links.map(([path, label]) => (
                  <li key={path}>
                    <a href={`${publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")}${path}`} className={navLink}>
                      {label}
                    </a>
                  </li>
                ))}
                {group.title === "Lehetőségek" && (
                  <li>
                    <a href={COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag"} className={navLink} data-track="skool-lablec">
                      Upāya Társaság a Skoolon
                    </a>
                  </li>
                )}
                {group.title === "Jogi és kapcsolat" && (
                  <>
                    <li>
                      <a href={`mailto:${SITE.email}`} className={navLink}>
                        {SITE.email}
                      </a>
                    </li>
                    <li>
                      <ConsentSettingsButton className={navLink} />
                    </li>
                  </>
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-0">
          <span className="text-xs uppercase tracking-[0.16em] text-gold-ink">Kövess</span>
          <a href={SITE.social.facebook} target="_blank" rel="noopener" className={`${navLink} inline-flex items-center gap-1.5`} data-track="facebook">
            <FacebookIcon /> Upāya Társaság
          </a>
          <a href={SITE.social.instagram} target="_blank" rel="noopener" className={`${navLink} inline-flex items-center gap-1.5`} data-track="instagram-upaya">
            <InstagramIcon /> @upayatarsasag
          </a>
          <a href={SITE.social.instagramBalint} target="_blank" rel="noopener" className={`${navLink} inline-flex items-center gap-1.5`} data-track="instagram-balint">
            <InstagramIcon /> @akardosbalint
          </a>
        </div>
      </div>
    </footer>
  );
}
