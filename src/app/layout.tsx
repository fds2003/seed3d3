import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FAQ_ITEMS, SITE_CONFIG } from "@/data/seed3d3";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    "seed3d3",
    "Seed3D 3.0",
    "Seed3D",
    "ByteDance Seed3D",
    "Jimeng 3D",
    "Dreamina 3D",
    "multi-view image to 3D",
    "6-view 3D generator",
    "3D Director AI",
    "GLB 3D model viewer",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.domain}/`,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Seed3D 3.0 (seed3d3) Multi-View Image to 3D & 3D Director Companion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/og-cover.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Seed3D 3.0 Companion Toolkit (seed3d3)",
    applicationCategory: "DesignApplication",
    operatingSystem: "Web Browser",
    url: `${SITE_CONFIG.domain}/`,
    description: SITE_CONFIG.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "6-View Reference Grid Splitter (2x3 & 3x2)",
      "Client-side ZIP Packaging for Multi-View Images",
      "3D Director Camera & Motion Prompt Builder",
      "Interactive GLB 3D Textured Model Viewer",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html lang="en" className={inter.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="antialiased selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
