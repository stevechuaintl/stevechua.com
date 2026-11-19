import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { assertContentValid } from "@/lib/articles";
import { allowIndexing } from "@/lib/indexing";
import { origin, personJsonLd, site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Steve Chua · Executive Life and Leadership Coach",
    template: "%s · Steve Chua",
  },
  description:
    "Steve Chua is an executive life and leadership coach helping leaders build healthier cultures, clearer decisions, and a life that can carry the work.",
  applicationName: "Steve Chua",
  authors: [{ name: "Steve Chua", url: origin }],
  robots: allowIndexing() ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Steve Chua",
    images: [{ url: "/images/net/_G0A5537.jpeg", alt: "Portrait of Steve Chua" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ee",
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${origin}/#website`,
  url: origin,
  name: site.siteName,
  description: site.tagline,
  publisher: { "@id": personJsonLd["@id"] },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await assertContentValid();

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${sans.variable}`}>
      <body className="min-h-screen antialiased">
        <JsonLd data={personJsonLd} />
        <JsonLd data={website} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-gold focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Header nav={site.nav} cta={site.navCta} />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
