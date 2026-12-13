import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site.config";
import { defaultLocale, dir, getContent } from "@/lib/content";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const content = getContent(defaultLocale);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: content.meta.title,
    template: "%s | Healthcare Digital Studio",
  },
  description: content.meta.description,
  applicationName: siteConfig.name,
  keywords: [
    "medical website design",
    "doctor website",
    "clinic website development",
    "healthcare digital agency",
    "medical landing page",
    "appointment booking integration",
    "Egypt healthcare marketing",
    "Arab region clinic websites",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: content.meta.title,
    description: content.meta.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
  },
  robots: { index: true, follow: true },
  category: "healthcare",
};

export const viewport: Viewport = {
  themeColor: "#0B1B18",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  slogan: siteConfig.tagline,
  description: content.meta.description,
  url: siteConfig.url,
  areaServed: ["Egypt", "Arab region", "Worldwide"],
  knowsAbout: [
    "Doctor website design",
    "Clinic website development",
    "Medical landing pages",
    "Online appointment booking integration",
    "Healthcare digitalization",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Healthcare web design services",
    itemListElement: content.services.items.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.description },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale} dir={dir(defaultLocale)} className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-bone"
        >
          Skip to content
        </a>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
