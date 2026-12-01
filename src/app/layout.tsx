import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/500-italic.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { themeInitScript } from "@/components/theme";
import { resolvedSiteUrl } from "@/lib/site";

const TITLE = "Kardos Bálint · Sādhana Társaság";
const DESCRIPTION =
  "Vedd újra a kezedbe az életed irányítását. Havidíjas online közösség: jelenlét, tudatosság, szabadság – tréningekkel, integrációs programokkal és élő gyakorlással.";

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl()),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: "Kardos Bálint",
    title: "Vedd újra a kezedbe az életed irányítását.",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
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
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
        {/* Süti nélküli, összesített látogatottságmérés (Vercel Web Analytics). */}
        <Analytics />
      </body>
    </html>
  );
}
