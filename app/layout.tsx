import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Source_Serif_4 } from "next/font/google";
import { ContactProvider } from "@/components/contact-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { assertContentValid } from "@/lib/articles";
import { getCopy } from "@/lib/copy";
import { allowIndexing } from "@/lib/indexing";
import { headshot, inquiryTypes, origin, personJsonLd, site } from "@/lib/site";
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

const copy = getCopy();

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: `${copy.sitewide.name} · ${copy.sitewide.title}`,
    template: `%s · ${copy.sitewide.name}`,
  },
  description: copy.sitewide.metaDescription,
  applicationName: copy.sitewide.name,
  authors: [{ name: copy.sitewide.name, url: origin }],
  robots: allowIndexing() ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: copy.sitewide.name,
    images: [{ url: headshot.src, alt: headshot.alt, width: headshot.width, height: headshot.height }],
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
  description: copy.sitewide.metaDescription,
  publisher: { "@id": personJsonLd["@id"] },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await assertContentValid();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const emailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);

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
        <ContactProvider
          label={copy.contact.title}
          success={copy.contact.success}
          successFallback={copy.contact.successFallback}
          submitLabel={copy.contact.submit}
          siteKey={siteKey}
          inquiryTypes={inquiryTypes}
          languageNote={site.languages.note}
          emailConfigured={emailConfigured}
          directEmail={site.contact.directEmail}
          inquiryTypeRequired={site.contact.inquiryTypeRequired}
        >
          <Header nav={site.nav} ctaLabel={copy.sitewide.cta} eyebrow={copy.sitewide.title} />
          <main id="content">{children}</main>
          <Footer />
        </ContactProvider>
      </body>
    </html>
  );
}
