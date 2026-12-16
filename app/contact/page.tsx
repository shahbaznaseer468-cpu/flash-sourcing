import { Suspense } from "react";
import SiteShell from "@/components/site-shell";
import InquiryForm from "@/components/inquiry-form";
import { ContentSection, PageHero, SectionTitle } from "@/components/page-sections";
import { WhatsAppIcon } from "@/components/icons";

export const metadata = {
  title: "Contact Us | Flash Sourcing",
  description:
    "Get in touch with Flash Sourcing. Send your product sourcing or freight inquiry directly via email, phone (0322 9344312), or WhatsApp.",
};

const knownServices = [
  "General Inquiry",
  "Sourcing & Services",
  "Clothes",
  "Shoes",
  "Electronics",
  "Hardware",
  "Kitchen Products",
  "Freight Services",
];

async function FormWithParams({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string; product?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const rawService = params.service || "";
  const rawProduct = params.product || "";
  const matchedService = knownServices.find(
    (s) => s.toLowerCase() === rawService.toLowerCase()
  );
  const defaultService = matchedService || "General Inquiry";

  return <InquiryForm defaultService={defaultService} defaultProduct={rawProduct} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string; product?: string }>;
}) {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact Flash Sourcing"
        title="Tell us what your business needs."
        description="Have a product in mind or a freight question? Send your requirements and preferred contact details. You can also reach us directly by email, phone, or WhatsApp."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
        alt="Business team discussing a project"
      />

      <ContentSection>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              eyebrow="Get in touch"
              title="We would be glad to hear from you"
              description="Share your product details, quantity, specifications and destination. The more information you provide, the easier it is to understand your inquiry."
            />
            <div className="space-y-4">
              <a
                href="mailto:flashsourcingagency@gmail.com"
                className="flex items-start gap-4 rounded-2xl border border-neutral-200 p-5 transition hover:border-red-200"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xl text-red-700">
                  ✉
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">Email Us Directly</span>
                  <span className="mt-1 block break-all text-sm text-neutral-600">
                    flashsourcingagency@gmail.com
                  </span>
                  <span className="mt-2 inline-flex items-center text-xs font-bold text-red-700">
                    Open in your email app ↗
                  </span>
                </span>
              </a>

              <a
                href="https://wa.me/923229344312"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-neutral-200 p-5 transition hover:border-[#25D366]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">WhatsApp</span>
                  <span className="mt-1 block text-sm text-neutral-600">
                    0322 9344312 (+92 322 9344312)
                  </span>
                  <span className="mt-2 inline-flex items-center text-xs font-bold text-[#128C7E]">
                    Chat on WhatsApp ↗
                  </span>
                </span>
              </a>

              <a
                href="tel:+923229344312"
                className="flex items-start gap-4 rounded-2xl border border-neutral-200 p-5 transition hover:border-red-200"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xl text-red-700">
                  ☎
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">Phone Call</span>
                  <span className="mt-1 block text-sm text-neutral-600">
                    0322 9344312 (+92 322 9344312)
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-neutral-200 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-xl">
                  📍
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-extrabold">Office Address</span>
                  <p className="mt-1 text-sm leading-6 text-neutral-600">
                    Flash Sourcing Agency, Lahore, Pakistan
                    <br />
                    <span className="text-xs text-neutral-500">
                      (Sourcing &amp; Freight Coordination Desk)
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionTitle
              eyebrow="Send an inquiry"
              title="What can we help you source?"
              description="Complete the fields below. The form prepares an email to flashsourcingagency@gmail.com in your email application."
            />
            <Suspense fallback={<InquiryForm defaultService="General Inquiry" />}>
              <FormWithParams searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </ContentSection>

      {/* Location Map */}
      <ContentSection muted>
        <SectionTitle
          eyebrow="Our location"
          title="Find us on the map"
          description="Reach out online anytime or visit by appointment."
        />
        <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
          <iframe
            title="Flash Sourcing Location Map"
            src="https://www.google.com/maps?q=Lahore,Pakistan&output=embed"
            className="h-72 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </ContentSection>
    </SiteShell>
  );
}
