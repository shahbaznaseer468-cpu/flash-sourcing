"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, type CategoryConfig } from "@/lib/catalog";

export default function HomeShowcase() {
  const [activeSlug, setActiveSlug] = useState<CategoryConfig["slug"]>("clothes");
  const activeCategory =
    CATEGORIES.find((cat) => cat.slug === activeSlug) ?? CATEGORIES[0];

  return (
    <>
      {/* 5 Category Tiles */}
      <section
        id="categories"
        className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-700">
            5 Core Categories
          </p>
          <p className="text-xs text-neutral-500">
            Select a category to preview products or open its full page
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((category) => {
            const isSelected = category.slug === activeSlug;
            return (
              <div
                key={category.slug}
                className={`group flex items-center gap-3 rounded-2xl border p-3 transition hover:-translate-y-0.5 hover:shadow-lg ${
                  isSelected
                    ? "border-red-600 bg-red-50/40 shadow-sm"
                    : "border-neutral-200 bg-white hover:border-red-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveSlug(category.slug)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <img
                    src={category.image}
                    alt={category.shortName}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover sm:h-16 sm:w-16"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-extrabold text-neutral-950">
                      {category.shortName}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[11px] leading-4 text-neutral-500">
                      {category.shortTagline}
                    </span>
                  </span>
                </button>
                <Link
                  href={`/${category.slug}`}
                  aria-label={`Open ${category.shortName} page`}
                  title={`View all ${category.shortName}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-700 text-sm text-white transition hover:bg-neutral-950"
                >
                  ↗
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Showcase filtered by selected category */}
      <section className="mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-700">
              Explore our categories
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
              {activeCategory.shortName} products ready to source.
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600 sm:text-base">
              Click any category below to preview related products, or open the
              category page for full details.
            </p>
          </div>

          <Link
            href={`/${activeCategory.slug}`}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-neutral-900 transition hover:border-red-700 hover:text-red-700 sm:self-auto sm:text-sm"
          >
            View all {activeCategory.shortName} ↗
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter showcase by category"
          className="mb-6 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = category.slug === activeSlug;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(category.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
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

        {/* 4 Related Products for the Selected Category */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeCategory.products.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden bg-neutral-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-red-700">
                  {activeCategory.shortName}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="text-base font-extrabold text-neutral-950">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-5 text-neutral-600 sm:text-sm sm:leading-6">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      activeCategory.serviceName
                    )}&product=${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-neutral-950"
                  >
                    Inquire Now <span aria-hidden="true">↗</span>
                  </Link>
                  <Link
                    href={`/${activeCategory.slug}`}
                    className="text-xs font-bold text-neutral-500 hover:text-red-700"
                  >
                    More in {activeCategory.shortName}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
