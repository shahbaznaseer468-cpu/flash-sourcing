import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteShell from "./site-shell";
import { ContentSection, InfoCard, PageHero, SectionTitle } from "./page-sections";
import type { CategoryConfig } from "@/lib/catalog";

export type { CategoryConfig };

export default function CategoryPage({ category }: { category: CategoryConfig }) {
  return (
    <SiteShell>
      <PageHero
        eyebrow={category.eyebrow}
        title={`Source ${category.name} for Your Business`}
        description={category.description}
        image={category.image}
        alt={category.alt}
      />
      <ContentSection>
        <SectionTitle
          eyebrow="Explore product options"
          title={`${category.name} product ideas`}
          description="Browse sample product lines we source. Share your target specs, branding, or quantity and we will confirm supplier options and pricing."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {category.products.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-52 overflow-hidden bg-neutral-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-extrabold text-neutral-950">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">
                  {product.description}
                </p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      category.serviceName
                    )}&product=${encodeURIComponent(product.name)}`}
                    className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-neutral-950"
                  >
                    Inquire Now <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
              </div>
            </article>
          ))}
        </div>
      </ContentSection>
      <ContentSection muted>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Sourcing support"
              title="Tell us what you need"
              description={category.sourcingNote}
            />
            <Link
              href={`/contact?service=${encodeURIComponent(category.serviceName)}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-5 py-3.5 text-sm font-bold text-white hover:bg-red-800"
            >
              Request a Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard
              title="Share specifications"
              text="Send photos, dimensions, materials, target quantity or other product requirements."
            />
            <InfoCard
              title="Review the options"
              text="Discuss suitable options, quotations, and any relevant sourcing or shipping details."
            />
          </div>
        </div>
      </ContentSection>
    </SiteShell>
  );
}
