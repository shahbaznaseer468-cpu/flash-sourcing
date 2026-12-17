import { Suspense } from "react";
import { notFound } from "next/navigation";
import CategoryPage from "@/components/category-page";
import { CATEGORIES } from "@/lib/catalog";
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
    return { title: "Category Not Found | Flash Sourcing" };
  }

  return {
    title: `${category.name} Sourcing | Flash Sourcing`,
    description: category.description,
  };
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

  return <CategoryPage category={category} />;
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
