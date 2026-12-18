import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteShell from "@/components/site-shell";
import InquiryForm from "@/components/inquiry-form";
import { ContentSection, InfoCard, PageHero, SectionTitle } from "@/components/page-sections";
import { WhatsAppIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";
import { formatTelUrl, formatWhatsAppUrl, getSiteData } from "@/lib/supabase";

export const metadata = buildPageMetadata({
  title: "Freight Services (Sea, Air & Express) | Flash Sourcing",
  description:
    "Ask Flash Sourcing about Sea, Air, and Express freight options from China, shipping steps, consolidation, and destination-specific quotations.",
  path: "/freight",
});

const options = [
  {
    title: "Sea Freight",
    text: "Cost-effective option for larger shipments, full containers (FCL), or consolidated cargo (LCL) where transit time is flexible.",
    number: "01",
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Air Freight",
    text: "Ideal for time-sensitive commercial cargo and seasonal inventory where faster transit times matter.",
    number: "02",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Express Shipping",
    text: "Door-to-door courier options for product samples, urgent parcels, and smaller commercial batches.",
    number: "03",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85",
  },
];

const shippingSteps = [
  {
    number: "01",
    title: "Share Cargo Details",
    text: "Provide product type, carton count, estimated weight, volume, and destination city.",
  },
  {
    number: "02",
    title: "Select Freight Mode",
    text: "Compare Sea, Air, or Express transit timelines and pricing options.",
  },
  {
    number: "03",
    title: "Consolidation & Docs",
    text: "Coordinate supplier pickup, warehouse consolidation, packing lists, and invoices.",
  },
  {
    number: "04",
    title: "Dispatch & Delivery",
    text: "Track shipment progress through customs clearance to your destination.",
  },
];

export default async function FreightPage() {
  const { categories, settings } = await getSiteData();
  const waUrl = formatWhatsAppUrl(settings.whatsapp);
  const telUrl = formatTelUrl(settings.phone);

  const serviceOptions = [
    "General Inquiry",
    "Sourcing & Services",
    ...categories.map((c) => c.serviceName),
    "Freight Services",
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow="Freight services"
        title="Explore shipping options for your cargo."
        description="Share your cargo details and destination to start a freight inquiry. Available routes, pricing, handling requirements and delivery estimates are confirmed for each shipment."
        image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=85"
        alt="Cargo containers at a freight port"
        whatsapp={settings.whatsapp}
      />

      <ContentSection>
        <SectionTitle
          eyebrow="Shipping options"
          title="Which freight option fits your shipment?"
          description="The right option depends on cargo type, dimensions, weight, destination, timing and any special handling requirements."
        />
        <div className="grid gap-4 md:grid-cols-3 sm:gap-5">
          {options.map((item) => (
            <article
              key={item.number}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="h-44 overflow-hidden bg-neutral-100 sm:h-48">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-xs font-black text-red-700 sm:h-9 sm:w-9 sm:rounded-xl">
                  {item.number}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-neutral-950 sm:mt-4 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-5 text-neutral-600 sm:mt-2 sm:text-sm sm:leading-6">
                  {item.text}
                </p>
                <a
                  href="#freight-quote"
                  className="mt-3.5 inline-flex items-center gap-1.5 self-start rounded-lg bg-red-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-neutral-950"
                >
                  Get a Quote <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </ContentSection>

      <ContentSection muted>
        <SectionTitle
          eyebrow="Shipping steps"
          title="How freight coordination works"
          description="A clear four-step process from cargo details to destination delivery."
        />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {shippingSteps.map((step) => (
            <InfoCard
              key={step.number}
              number={step.number}
              title={step.title}
              text={step.text}
            />
          ))}
        </div>
      </ContentSection>

      <ContentSection>
        <div id="freight-quote" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle
              eyebrow="Freight inquiry"
              title="Get a Freight Quote"
              description="Please include origin if known, destination, product or cargo type, approximate quantity, weight and dimensions if available."
            />
            <div className="space-y-2.5 text-xs text-neutral-700 sm:space-y-3 sm:text-sm">
              <p>
                <strong>Email:</strong>{" "}
                <a
                  className="font-semibold text-red-700 underline"
                  href={`mailto:${settings.email}`}
                >
                  {settings.email}
                </a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a
                  className="font-semibold text-neutral-900 underline"
                  href={telUrl}
                >
                  {settings.phone}
                </a>
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-bold text-neutral-800 hover:border-[#25D366] hover:text-[#128C7E]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/contact?service=Freight%20Services"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-bold text-neutral-800 hover:border-red-700 hover:text-red-700"
                >
                  Open Contact Page
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          <InquiryForm
            defaultService="Freight Services"
            freight
            serviceOptions={serviceOptions}
            contactEmail={settings.email}
            whatsapp={settings.whatsapp}
          />
        </div>
      </ContentSection>
    </SiteShell>
  );
}
