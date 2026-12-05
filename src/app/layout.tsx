import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/500-italic.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Analytics as SiteAnalytics } from "@/components/analytics";
import { themeInitScript } from "@/components/theme";
import { resolvedSiteUrl } from "@/lib/site";
import { COMMUNITY } from "@/lib/community";
import { SITE } from "@/lib/site";

const TITLE = "Kardos Bálint · Upāya Társaság";
const DESCRIPTION =
  "Ősi légző- és meditációs gyakorlatok, az életmódorvoslás szemléletével. Havidíjas online közösség három szakasszal (jelenlét, tudatosság, szabadság), tréningekkel, integrációs programokkal és élő közös gyakorlással.";

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl()),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: "Kardos Bálint",
    title: "Ősi jógikus gyakorlatok modern tudományos alapon · Upāya Társaság",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  // Upāya-ikonok új fájlnéven, hogy a böngészők ne a korábbi, eltárolt ikont mutassák.
  icons: {
    icon: [
      { url: "/icons/upaya-favicon.ico", sizes: "48x48" },
      { url: "/icons/upaya-icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/upaya-icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/upaya-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/icons/upaya-favicon.ico",
    apple: [{ url: "/icons/upaya-apple-180.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

// Strukturált adat a keresőknek; az ékezet nélküli alak az „upaya” keresésekhez.
const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMMUNITY.name,
  alternateName: "Upaya Társaság",
  url: resolvedSiteUrl(),
  sameAs: [SITE.social.facebook, SITE.social.instagram],
  founder: {
    "@type": "Person",
    name: "Kardos Bálint",
    jobTitle: "Jógaoktató, életmódorvoslás-alapú életmód-tanácsadó",
    sameAs: [SITE.social.instagramBalint],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
        {/* Süti nélküli, összesített látogatottságmérés (Vercel Web Analytics). */}
        <Analytics />
        {/* Umami (sütimentes) + hozzájárulás után GTM és Clarity. */}
        <SiteAnalytics />
      </body>
    </html>
  );
}
