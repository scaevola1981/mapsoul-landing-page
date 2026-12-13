import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { FAQS, SERVICES } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import PageWallpaper from "@/components/PageWallpaper";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#15274b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: SITE.fullTitle,
    template: `%s | ${SITE.brand}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.fullTitle,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.brand,
    locale: SITE.locale,
    type: "website",
    images: [
      {
        url: "/images/bg/hero-aurora-moon.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.brand} – ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} – ${SITE.tagline}`,
    description: SITE.description,
    images: ["/images/bg/hero-aurora-moon.jpg"],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: `${SITE.brand} – ${SITE.tagline}`,
  url: SITE.url,
  description: SITE.description,
  provider: {
    "@type": "Person",
    name: SITE.author.name,
    jobTitle: "Astrolog",
    email: SITE.author.email,
    description: SITE.author.bio,
  },
  areaServed: {
    "@type": "Country",
    name: "Romania",
  },
  serviceType: SERVICES.map((s) => s.title),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: [
        item.answer,
        item.bullets ? item.bullets.join(", ") + "." : "",
        item.closing ?? "",
      ]
        .filter(Boolean)
        .join(" "),
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-[#e8c684]/25 selection:text-[#fbf5e8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Unique full-page fixed wallpaper per route */}
        <PageWallpaper />
        <div
          aria-hidden="true"
          className="starfield-layer pointer-events-none fixed inset-0 -z-10 opacity-45"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#e8c684] focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#122242]"
        >
          Sari la conținut
        </a>

        <div aria-hidden="true" className="scroll-progress-bar" />
        <Navbar />
        <div id="main-content">{children}</div>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}
