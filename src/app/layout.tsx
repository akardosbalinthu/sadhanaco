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
import { jsonLd } from "@/lib/seo";

const TITLE = "Kardos Bálint · Upāya Társaság";
// Legfeljebb kb. 155 karakter, hogy a találati listában ne vágja le a kereső.
const DESCRIPTION =
  "Élő Tréning és Meditációs Est Budapesten, online gyakorlóközösség. Kardos Bálint jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó.";

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl()),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: "Kardos Bálint · Upāya Társaság",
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

// Strukturált adat a keresőknek (2026. december 7.): webhely, szervezet és személy egy gráfban, egymásra hivatkozva.
// Az ékezet nélküli alak az „upaya” keresésekhez. A végzettségek a szakértelem igazolásához (E-E-A-T) kellenek.
const SITE_URL = resolvedSiteUrl().replace(/\/$/, "");
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Kardos Bálint · Upāya Társaság",
      inLanguage: "hu-HU",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMMUNITY.name,
      alternateName: "Upaya Társaság",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icons/upaya-icon-512.png`,
      sameAs: [SITE.social.facebook, SITE.social.instagram, COMMUNITY.skoolUrl],
      founder: { "@id": `${SITE_URL}/#balint` },
      email: SITE.email,
      // Elérhetőség (audit, 5. kör): a keresők és az AI-asszisztensek innen tudják, hol lehet kapcsolatba lépni.
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE.email,
        url: `${SITE_URL}/kapcsolat`,
        availableLanguage: ["hu"],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#balint`,
      name: "Kardos Bálint",
      url: `${SITE_URL}/rolam`,
      image: `${SITE_URL}/images/rolam/portre-feher-ing.webp`,
      jobTitle: "Jógaoktató, életmódorvoslás-alapú életmód-tanácsadó",
      knowsAbout: ["légzőgyakorlatok", "meditáció", "jóga", "életmódorvoslás", "stresszkezelés"],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Jógaoktató (RYT-500)",
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: "Rudra YogPeeth Yoga Ashram, Rishikesh", url: "https://www.rudrayogpeeth.org" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Lifestyle Medicine Consultant (életmódorvoslás-alapú életmód-tanácsadó)",
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: "LifestylePro Academy", url: "https://lifestylepro.hu" },
        },
      ],
      sameAs: [SITE.social.instagramBalint],
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
  ],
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
          dangerouslySetInnerHTML={{ __html: jsonLd(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
        {/* Süti nélküli, összesített látogatottságmérés (Vercel Web Analytics). */}
        <Analytics />
        {/* Saját, sütimentes mérés + hozzájárulás után GTM, Clarity és Meta Pixel. */}
        <SiteAnalytics />
      </body>
    </html>
  );
}
