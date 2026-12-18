import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteShell from "@/components/site-shell";
import { ContentSection, InfoCard, PageHero, SectionTitle } from "@/components/page-sections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Sourcing & Services | Flash Sourcing",
  description:
    "Explore China product research, supplier verification, quotation coordination, and freight planning with Flash Sourcing.",
  path: "/sourcing-services",
});

const services = [
  { title: "Product research", text: "Clarify your product idea, specifications, target quantity and destination market." },
  { title: "Sourcing options", text: "Discuss potential product and supplier options based on your stated requirements." },
  { title: "Quotation coordination", text: "Organize the details needed to review product pricing and applicable charges." },
  { title: "Freight planning", text: "Explore shipping methods and request freight information for your destination." },
  { title: "Order coordination", text: "Discuss next steps and information needed before proceeding with a sourcing request." },
  { title: "Product category inquiries", text: "Send requests across apparel, shoes, electronics, hardware and kitchen products." },
];
const steps = [
  ["01", "Share your requirements", "Tell us the product, specifications, quantity, target budget if available and destination."],
  ["02", "Review possible options", "Discuss suitable product details and any sourcing information that can be confirmed."],
  ["03", "Request a quotation", "Review the proposed quotation and clarify what is included before making a decision."],
  ["04", "Discuss shipping", "Ask about freight options, destination requirements and the next steps for your shipment."],
];

export default function SourcingServicesPage() {
  return <SiteShell>
    <PageHero eyebrow="Sourcing & services" title="A clearer path from product idea to inquiry." description="Flash Sourcing helps businesses organize product requirements and explore sourcing and freight options. Start with what you need, and we can discuss the next steps." image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85" alt="Warehouse inventory and logistics" />
    <ContentSection>
      <SectionTitle eyebrow="How we can help" title="Sourcing support built around your requirements" description="Share as much detail as you have. Product availability, supplier information, costs and service scope are confirmed individually for each inquiry." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map((item) => <InfoCard key={item.title} title={item.title} text={item.text} />)}</div>
    </ContentSection>
    <ContentSection muted>
      <SectionTitle eyebrow="Our process" title="Four straightforward steps" description="A simple starting point for discussing a product or freight request." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, text]) => <InfoCard key={number} number={number} title={title} text={text} />)}</div>
    </ContentSection>
    <ContentSection>
      <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-neutral-950 p-7 text-white sm:p-10 lg:flex-row lg:items-center">
        <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">Start an inquiry</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">What are you looking to source?</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-300">Send the product details, quantity and destination. We can use that information to discuss the next steps.</p></div>
        <Link href="/contact?service=Sourcing%20%26%20Services" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-red-700 px-5 py-3.5 text-sm font-bold text-white hover:bg-red-600">Request a Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    </ContentSection>
  </SiteShell>;
}
