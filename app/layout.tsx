import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DEFAULT_KEYWORDS, SITE_URL } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Flash Sourcing | China Product Sourcing & Freight Solutions",
    template: "%s",
  },
  description:
    "Your trusted sourcing partner for products from China. Source smart and ship confidently across apparel, footwear, electronics, hardware, kitchenware, perfumes, and freight.",
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: "Flash Sourcing" }],
  creator: "Flash Sourcing",
  publisher: "Flash Sourcing",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Flash Sourcing",
    title: "Flash Sourcing | China Product Sourcing & Freight Solutions",
    description:
      "From China supplier discovery to sea, air, and express freight coordination, Flash Sourcing helps businesses source smart and ship confidently.",
    images: [
      {
        url: "/logo.png",
        alt: "Flash Sourcing Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flash Sourcing | China Product Sourcing & Freight Solutions",
    description:
      "From China supplier discovery to sea, air, and express freight coordination.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
