import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, Package, Plane, Ship } from "lucide-react";
import SiteShell from "@/components/site-shell";
import HomeShowcase from "@/components/home-showcase";
import { HeroSourcingEmblem, WhatsAppIcon } from "@/components/icons";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { formatWhatsAppUrl, getSiteData } from "@/lib/supabase";

export const metadata = buildPageMetadata({
  title: "Flash Sourcing | China Product Sourcing & Freight Solutions",
  description:
    "Partner with Flash Sourcing for reliable China product sourcing, supplier verification, custom OEM/private label orders, and sea, air & express freight forwarding.",
  path: "/",
});

const steps = [
  {
    number: "01",
    title: "Share Your Needs",
    text: "Tell us what product you need, your quantity and specifications.",
  },
  {
    number: "02",
    title: "Source Suppliers",
    text: "We help identify suitable sourcing options for your requirements.",
  },
  {
    number: "03",
    title: "Review Your Quote",
    text: "Review the proposed product costs and applicable sourcing charges.",
  },
  {
    number: "04",
    title: "Arrange Freight",
    text: "Discuss shipping options and the next steps for your shipment.",
  },
];

const freightOptions = [
  {
    title: "Sea Freight",
    text: "Cost-effective option for larger shipments or flexible transit times.",
    Icon: Ship,
  },
  {
    title: "Air Freight",
    text: "Fast air cargo options for shipments where speed matters.",
    Icon: Plane,
  },
  {
    title: "Express Shipping",
    text: "Door-to-door courier options for samples and urgent parcels.",
    Icon: Package,
  },
];

function ArrowIcon() {
  return <ArrowUpRight className="inline-block h-4 w-4" aria-hidden="true" />;
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 max-w-2xl sm:mb-8">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-red-700 sm:text-xs">
        {eyebrow}
      </p>
      <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <p className="mt-2 text-xs leading-6 text-neutral-600 sm:mt-3 sm:text-base sm:leading-7">
        {description}
      </p>
    </div>
  );
}

export default async function Home() {
  const { categories, settings } = await getSiteData();
  const waUrl = formatWhatsAppUrl(settings.whatsapp);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.companyName,
    description: settings.announcement,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    areaServed: ["PK", "CN", "Worldwide"],
    sameAs: [waUrl],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero */}
      <section id="home" className="mx-auto max-w-[1600px] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-2xl bg-neutral-100 sm:rounded-3xl">
          <div className="absolute -right-24 -top-24 hidden h-[420px] w-[420px] rounded-full bg-red-700 sm:block lg:h-[540px] lg:w-[540px]" />
          <div className="absolute right-0 top-0 h-full w-full bg-gradient-to-r from-neutral-100 via-neutral-100/95 to-transparent" />

          <div className="relative grid items-center gap-6 p-5 sm:p-10 lg:min-h-[430px] lg:grid-cols-2 lg:p-14">
            <div className="relative z-10 max-w-xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-red-800 sm:mb-5 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-red-700" />
                Sourcing made simpler
              </p>

              <h1 className="text-2xl font-black leading-[1.12] tracking-tight text-neutral-950 sm:text-4xl lg:text-6xl">
                Your Products.
                <br />
                <span className="text-red-700">Sourced in China.</span>
                <br />
                Ready for Business.
              </h1>

              <p className="mt-3 max-w-md text-xs leading-6 text-neutral-600 sm:mt-5 sm:text-base sm:leading-7">
                From product discovery to freight coordination, we help
                businesses explore sourcing options and ship confidently.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
                <Link
                  href="/contact"
                  className="rounded-lg bg-red-700 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-red-700/15 transition hover:bg-red-800 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Contact Us <ArrowIcon />
                </Link>
                <Link
                  href="/sourcing-services"
                  className="rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-neutral-900 transition hover:border-red-700 hover:text-red-700 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-semibold text-neutral-600 sm:mt-8 sm:gap-x-5 sm:text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-red-700" aria-hidden="true" />
                  {categories.length} Product Categories
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-red-700" aria-hidden="true" />
                  Sourcing &amp; Freight Coordination
                </span>
              </div>
            </div>

            {/* Desktop Custom Sourcing & Freight Emblem */}
            <div className="relative z-10 hidden min-h-[350px] items-center justify-center lg:flex">
              <div className="relative h-[330px] w-[330px] xl:h-[370px] xl:w-[370px]">
                <HeroSourcingEmblem className="h-full w-full drop-shadow-2xl" />
                <div className="absolute -left-6 bottom-4 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-xl">
                  <p className="text-xs font-bold text-neutral-950">
                    One sourcing partner
                  </p>
                  <p className="mt-0.5 text-[11px] text-neutral-500">
                    Products · Suppliers · Freight
                  </p>
                </div>
                <div className="absolute right-0 top-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-red-700 shadow-lg">
                  SOURCE <span className="text-neutral-900">SMART</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Tiles + Related Products Showcase */}
      <HomeShowcase categories={categories} />

      {/* Services */}
      <section id="services" className="bg-neutral-50 py-10 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="From product idea to shipping plan."
            description="A straightforward process to help you explore product sourcing and freight options for your business."
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-xs font-black text-red-700 sm:h-11 sm:w-11 sm:rounded-xl sm:text-sm">
                  {step.number}
                </span>
                <h3 className="mt-3 text-sm font-extrabold sm:mt-4 sm:text-base">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-neutral-600 sm:mt-2 sm:text-sm sm:leading-6">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Freight */}
      <section id="freight" className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl bg-neutral-950 sm:rounded-3xl lg:grid-cols-2">
          <div className="p-5 sm:p-10 lg:p-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-400 sm:text-xs">
              Freight solutions
            </p>
            <h2 className="mt-3 text-xl font-black tracking-tight text-white sm:mt-4 sm:text-3xl lg:text-4xl">
              Need to move products from China?
            </h2>
            <p className="mt-3 max-w-md text-xs leading-6 text-neutral-300 sm:mt-4 sm:text-sm sm:leading-7">
              Explore sea freight, air cargo and express shipping options
              based on your cargo, destination and delivery requirements.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
              <Link
                href="/freight"
                className="rounded-lg bg-red-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-600 sm:px-5 sm:py-3 sm:text-sm"
              >
                Get a Freight Quote <ArrowIcon />
              </Link>
              <Link
                href="/contact?service=Freight%20Services"
                className="rounded-lg border border-neutral-600 px-4 py-2.5 text-xs font-bold text-white hover:border-white sm:px-5 sm:py-3 sm:text-sm"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="relative min-h-[200px] sm:min-h-[260px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=90"
              alt="Freight shipping containers"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/30 to-transparent" />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-3 sm:gap-4">
          {freightOptions.map((option) => {
            const IconComponent = option.Icon;
            return (
              <div
                key={option.title}
                className="rounded-2xl border border-neutral-200 p-4 sm:p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-700 sm:h-11 sm:w-11">
                  <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-extrabold sm:mt-4 sm:text-base">{option.title}</h3>
                <p className="mt-1 text-xs leading-5 text-neutral-600 sm:mt-2 sm:text-sm sm:leading-6">
                  {option.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-5 rounded-2xl bg-red-700 p-5 text-white sm:flex-row sm:items-center sm:rounded-3xl sm:p-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-100 sm:text-xs">
              Let&apos;s talk business
            </p>
            <h2 className="mt-2 text-xl font-black sm:mt-3 sm:text-3xl lg:text-4xl">
              Have a product in mind?
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-5 text-red-50 sm:mt-3 sm:text-sm sm:leading-6">
              Share your product details and quantity. Our team can help
              you explore the next steps for sourcing and shipping.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-extrabold text-red-700 transition hover:bg-neutral-100 sm:px-5 sm:py-3.5 sm:text-sm"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send Email
              <ArrowIcon />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-white bg-transparent px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-white/10 sm:px-5 sm:py-3.5 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
