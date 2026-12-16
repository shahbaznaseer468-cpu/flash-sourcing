import Link from "next/link";
import SiteShell from "@/components/site-shell";
import HomeShowcase from "@/components/home-showcase";
import { HeroSourcingEmblem, WhatsAppIcon } from "@/components/icons";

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
    text: "A shipping option to consider for larger or less time-sensitive cargo.",
    icon: "🚢",
  },
  {
    title: "Air Freight",
    text: "Explore air cargo options for shipments where speed matters.",
    icon: "✈️",
  },
  {
    title: "Express Shipping",
    text: "Ask about express services for eligible packages and destinations.",
    icon: "📦",
  },
];

const contactEmail = "flashsourcingagency@gmail.com";

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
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
    <div className="mb-8 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-700">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section id="home" className="mx-auto max-w-[1600px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-neutral-100">
          <div className="absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-red-700 sm:h-[540px] sm:w-[540px]" />
          <div className="absolute right-0 top-0 h-full w-full bg-gradient-to-r from-neutral-100 via-neutral-100/95 to-transparent" />

          <div className="relative grid min-h-[440px] items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div className="relative z-10 max-w-xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-red-800 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-red-700" />
                Sourcing made simpler
              </p>

              <h1 className="text-3xl font-black leading-[1.08] tracking-[-0.04em] text-neutral-950 sm:text-5xl lg:text-6xl">
                Your Products.
                <br />
                <span className="text-red-700">Sourced in China.</span>
                <br />
                Ready for Business.
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-neutral-600 sm:text-base">
                From product discovery to freight coordination, we help
                businesses explore sourcing options and bring their ideas
                closer to market.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-lg bg-red-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-700/15 transition hover:-translate-y-0.5 hover:bg-red-800"
                >
                  Contact Us <ArrowIcon />
                </Link>
                <Link
                  href="/sourcing-services"
                  className="rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 transition hover:border-red-700 hover:text-red-700"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-neutral-600">
                <span>✓ 5 Product Categories</span>
                <span>✓ Sourcing &amp; Freight Coordination</span>
              </div>
            </div>

            {/* Desktop Custom Sourcing & Freight Emblem (replaces old SALE image) */}
            <div className="relative z-10 hidden min-h-[370px] items-center justify-center lg:flex">
              <div className="relative h-[340px] w-[340px] xl:h-[380px] xl:w-[380px]">
                <HeroSourcingEmblem className="h-full w-full drop-shadow-2xl" />
                <div className="absolute -left-8 bottom-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl">
                  <p className="text-xs font-bold text-neutral-950">
                    One sourcing partner
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    Products · Suppliers · Freight
                  </p>
                </div>
                <div className="absolute right-0 top-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-red-700 shadow-lg">
                  SOURCE <span className="text-neutral-900">SMART</span>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Sourcing Emblem */}
            <div className="relative z-10 flex flex-col items-center gap-3 rounded-2xl border border-neutral-200 bg-white/80 p-5 backdrop-blur sm:flex-row sm:justify-between lg:hidden">
              <div className="h-28 w-28 shrink-0 sm:h-32 sm:w-32">
                <HeroSourcingEmblem className="h-full w-full" />
              </div>
              <div className="text-center sm:text-left">
                <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-red-700">
                  Source Smart · Ship Confidently
                </span>
                <p className="mt-2 text-sm font-bold text-neutral-950">
                  One partner for products, suppliers &amp; freight
                </p>
                <p className="mt-1 text-xs text-neutral-600">
                  Sea, Air &amp; Express shipping from China to your door.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5 Category Tiles + Related Products Showcase */}
      <HomeShowcase />

      {/* Services */}
      <section id="services" className="bg-neutral-50 py-14 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="From product idea to shipping plan."
            description="A straightforward process to help you explore product sourcing and freight options for your business."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-sm font-black text-red-700">
                  {step.number}
                </span>
                <h3 className="mt-5 font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Freight */}
      <section id="freight" className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-neutral-950 lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
              Freight solutions
            </p>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
              Need to move products from China?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-neutral-300">
              Explore sea freight, air cargo and express shipping options
              based on your cargo, destination and delivery requirements.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/freight"
                className="rounded-lg bg-red-700 px-5 py-3 text-sm font-bold text-white hover:bg-red-600"
              >
                Get a Freight Quote <ArrowIcon />
              </Link>
              <Link
                href="/contact?service=Freight%20Services"
                className="rounded-lg border border-neutral-600 px-5 py-3 text-sm font-bold text-white hover:border-white"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=90"
              alt="Freight shipping containers"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/30 to-transparent" />
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {freightOptions.map((option) => (
            <div
              key={option.title}
              className="rounded-2xl border border-neutral-200 p-5"
            >
              <span className="text-2xl">{option.icon}</span>
              <h3 className="mt-3 font-extrabold">{option.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {option.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 rounded-3xl bg-red-700 p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-100">
              Let&apos;s talk business
            </p>
            <h2 className="mt-3 text-2xl font-black sm:text-3xl lg:text-4xl">
              Have a product in mind?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-red-50">
              Share your product details and quantity. Our team can help
              you explore the next steps for sourcing and shipping.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contactEmail}`}
              className="shrink-0 rounded-lg bg-white px-5 py-3.5 text-sm font-extrabold text-red-700 transition hover:bg-neutral-100"
            >
              ✉ Send an Email <ArrowIcon />
            </a>
            <a
              href="https://wa.me/923229344312"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-white bg-transparent px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/10"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp 0322 9344312
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
