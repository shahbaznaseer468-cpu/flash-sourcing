"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CategoryConfig } from "@/lib/catalog";

export default function HomeShowcase({ categories }: { categories: CategoryConfig[] }) {
  const [activeSlug, setActiveSlug] = useState<string>(categories[0]?.slug || "clothes");
  const activeCategory =
    categories.find((cat) => cat.slug === activeSlug) ?? categories[0];

  if (!activeCategory) return null;

  return (
    <>
      {/* Category Tiles */}
      <section
        id="categories"
        className="mx-auto max-w-[1600px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8"
      >
        <div className="mb-3 flex flex-col gap-1 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-700 sm:text-xs">
            Product Categories
          </p>
          <p className="text-xs text-neutral-500">
            Tap any category to preview products below
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const isSelected = category.slug === activeCategory.slug;
            return (
              <div
                key={category.slug}
                className={`group flex items-center gap-2.5 rounded-xl border p-2.5 transition sm:rounded-2xl sm:p-3 ${
                  isSelected
                    ? "border-red-600 bg-red-50/50 shadow-sm"
                    : "border-neutral-200 bg-white hover:border-red-200 hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveSlug(category.slug)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <img
                    src={category.image}
                    alt={category.shortName}
                    className="h-10 w-10 shrink-0 rounded-lg object-cover sm:h-12 sm:w-12 sm:rounded-xl"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-extrabold text-neutral-950 sm:text-sm">
                      {category.shortName}
                    </span>
                    <span className="hidden truncate text-[10px] text-neutral-500 sm:block">
                      {category.products.length} items
                    </span>
                  </span>
                </button>
                <Link
                  href={`/${category.slug}`}
                  aria-label={`Open ${category.shortName} page`}
                  title={`View ${category.shortName}`}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-700 text-xs text-white transition hover:bg-neutral-950 sm:h-7 sm:w-7"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Showcase filtered by selected category */}
      <section className="mx-auto max-w-[1600px] px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-red-700 sm:text-xs">
              Explore {activeCategory.shortName}
            </p>
            <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
              {activeCategory.shortName} products ready to source.
            </h2>
            <p className="mt-1.5 text-xs leading-5 text-neutral-600 sm:mt-2 sm:text-sm sm:leading-6">
              {activeCategory.shortTagline || activeCategory.description}
            </p>
          </div>

          <Link
            href={`/${activeCategory.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-bold text-neutral-900 transition hover:border-red-700 hover:text-red-700 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            View all {activeCategory.shortName}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter showcase by category"
          className="mb-5 flex gap-2 overflow-x-auto pb-1"
        >
          {categories.map((category) => {
            const isSelected = category.slug === activeCategory.slug;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(category.slug)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:px-4 sm:py-2 sm:text-sm ${
                  isSelected
                    ? "bg-red-700 text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:border-red-300 hover:text-red-700"
                }`}
              >
                {category.shortName}
              </button>
            );
          })}
        </div>

        {/* Related Products Grid */}
        {activeCategory.products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
            <p className="text-sm font-bold text-neutral-900">
              {activeCategory.shortName} catalog is ready for custom sourcing inquiries.
            </p>
            <p className="mt-1 text-xs text-neutral-600">
              Share your product specifications, target quantity, and destination to get a quote.
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent(activeCategory.serviceName)}`}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-neutral-950"
            >
              Inquire About {activeCategory.shortName}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeCategory.products.map((product) => (
            <article
              key={`${activeCategory.slug}-${product.name}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative h-44 overflow-hidden bg-neutral-100 sm:h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-red-700">
                  {activeCategory.shortName}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-sm font-extrabold text-neutral-950 sm:text-base">
                  {product.name}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-5 text-neutral-600 sm:text-sm sm:leading-6">
                  {product.description}
                </p>
                <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      activeCategory.serviceName
                    )}&product=${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-neutral-950"
                  >
                    Inquire Now <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/${activeCategory.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-red-700"
                  >
                    Details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        )}
      </section>
    </>
  );
}
