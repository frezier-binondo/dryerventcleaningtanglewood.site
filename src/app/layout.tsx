import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Dryer Vent Cleaning Tanglewood TX",
    template: "%s",
  },
  description:
    "Dryer vent cleaning, inspection, repair and replacement in Tanglewood, TX (77056/77057). Safer airflow and faster drying. Call +1 (682) 255-3949.",
  keywords: [
    "dryer vent cleaning Tanglewood TX",
    "Summit Dryer Vent Cleaning Tanglewood",
    "dryer vent cleaning Houston",
    "residential dryer vent cleaning 77056",
    "commercial dryer vent cleaning Tanglewood",
    "dryer vent repair Tanglewood TX",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1200,
        height: 630,
        alt: "Summit Dryer Vent Cleaning Tanglewood TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "_-LyatgbSWDfQ3cEY5JDj0Z6mj5uHBpcxMKXG3EBLqg",
  },
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_CONFIG.domain}/#localbusiness`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
      telephone: SITE_CONFIG.phoneRaw,
      email: SITE_CONFIG.email,
      image: `${SITE_CONFIG.domain}/images/hero-home.jpg`,
      hasMap: SITE_CONFIG.googleMapsShareUrl,
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_CONFIG.coordinates.lat,
        longitude: SITE_CONFIG.coordinates.lng,
      },
      areaServed: [
        "Tanglewood, TX",
        "Galleria, TX",
        "Uptown, TX",
        "River Oaks, TX",
        "Briargrove, TX",
        "Memorial, TX",
        "Houston, TX",
      ],
      openingHours: "Mo-Sa 07:00-19:00",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domain}/#website`,
      url: SITE_CONFIG.domain,
      name: SITE_CONFIG.brandName,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-[#FAFAF8] text-slate-900">
        <JsonLd data={globalSchema} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
