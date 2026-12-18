import { Suspense } from "react";
import { notFound } from "next/navigation";
import CategoryPage from "@/components/category-page";
import { CATEGORIES } from "@/lib/catalog";
import { buildPageMetadata, DEFAULT_KEYWORDS, SITE_URL } from "@/lib/seo";
import { getSiteData } from "@/lib/supabase";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { categories } = await getSiteData();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found | Flash Sourcing",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${category.name} Sourcing from China | Flash Sourcing`,
    description: category.description || category.shortTagline,
    path: `/${category.slug}`,
    image: category.image || "/logo.png",
    keywords: [
      `${category.name} sourcing China`,
      `wholesale ${category.name}`,
      `${category.name} supplier China`,
      ...DEFAULT_KEYWORDS,
    ],
  });
}

async function CategoryBySlug({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { categories } = await getSiteData();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${category.name} Sourcing | Flash Sourcing`,
        description: category.description || category.shortTagline,
        url: `${SITE_URL}/${category.slug}`,
        image: category.image,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.name,
            item: `${SITE_URL}/${category.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryPage category={category} />
    </>
  );
}

export default function DynamicCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white text-sm text-neutral-500">
          Loading category...
        </div>
      }
    >
      <CategoryBySlug params={params} />
    </Suspense>
  );
}
