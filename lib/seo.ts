import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://flashsourcing.pk");

export const DEFAULT_KEYWORDS = [
  "China product sourcing",
  "Flash Sourcing",
  "China sourcing agent Pakistan",
  "Lahore sourcing agency",
  "import from China to Pakistan",
  "freight forwarding China",
  "sea freight China",
  "air cargo China",
  "wholesale supplier sourcing",
  "OEM private label China",
];

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image = "/logo.png",
  keywords = DEFAULT_KEYWORDS,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Flash Sourcing",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image.startsWith("http") ? image : `${SITE_URL}${image}`,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.startsWith("http") ? image : `${SITE_URL}${image}`],
    },
  };
}
