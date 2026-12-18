import { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import SiteShell from "@/components/site-shell";
import InquiryForm from "@/components/inquiry-form";
import { ContentSection, PageHero, SectionTitle } from "@/components/page-sections";
import { WhatsAppIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";
import { formatTelUrl, formatWhatsAppUrl, getSiteData } from "@/lib/supabase";

export const metadata = buildPageMetadata({
  title: "Contact Us | Flash Sourcing",
  description:
    "Get in touch with Flash Sourcing in Lahore. Send your China product sourcing or freight inquiry directly via email, phone, or WhatsApp.",
  path: "/contact",
});

async function FormWithParams({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string; product?: string }>;
}) {
  const [{ categories, settings }, params] = await Promise.all([
    getSiteData(),
    searchParams ? searchParams : Promise.resolve({} as { service?: string; product?: string }),
  ]);

  const serviceOptions = [
    "General Inquiry",
    "Sourcing & Services",
    ...categories.map((c) => c.serviceName),
    "Freight Services",
  ];

  const rawService = params.service || "";
  const rawProduct = params.product || "";
  const matchedService = serviceOptions.find(
    (s) => s.toLowerCase() === rawService.toLowerCase()
  );
  const defaultService = matchedService || "General Inquiry";

  return (
    <InquiryForm
      defaultService={defaultService}
      defaultProduct={rawProduct}
      serviceOptions={serviceOptions}
      contactEmail={settings.email}
      whatsapp={settings.whatsapp}
    />
  );
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string; product?: string }>;
}) {
  const { settings } = await getSiteData();
  const phoneNumbers = (settings.contactNumbers || []).filter(
    (c) => c.type === "phone" || c.type === "both"
  );
  const displayPhones =
    phoneNumbers.length > 0
      ? phoneNumbers
      : [{ label: "", number: settings.phone, type: "phone" as const }];
  const whatsappNumbers = (settings.contactNumbers || []).filter(
    (c) => c.type === "whatsapp" || c.type === "both"
  );
  const displayWhatsapps =
    whatsappNumbers.length > 0
      ? whatsappNumbers
      : [{ label: "", number: settings.whatsapp, type: "whatsapp" as const }];
  const displayEmails =
    settings.emails && settings.emails.length > 0 ? settings.emails : [settings.email];

  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact Flash Sourcing"
        title="Tell us what your business needs."
        description="Have a product in mind or a freight question? Send your requirements and preferred contact details. You can also reach us directly by email, phone, or WhatsApp."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
        alt="Business team discussing a project"
        whatsapp={settings.whatsapp}
      />

      <ContentSection>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              eyebrow="Get in touch"
              title="We would be glad to hear from you"
              description="Share your product details, quantity, specifications and destination. The more information you provide, the easier it is to understand your inquiry."
            />
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-neutral-200 p-4 transition hover:border-red-200 sm:gap-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700 sm:h-11 sm:w-11">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold sm:text-base">Email Us Directly</span>
                  <div className="mt-1 flex flex-col gap-1">
                    {displayEmails.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="inline-flex items-center gap-1 break-all text-xs font-semibold text-neutral-700 hover:text-red-700 sm:text-sm"
                      >
                        {em}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-red-700" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-neutral-200 p-4 transition hover:border-[#25D366] sm:gap-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] sm:h-11 sm:w-11">
                  <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold sm:text-base">WhatsApp</span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {displayWhatsapps.map((item, idx) => (
                      <a
                        key={`${item.number}-${idx}`}
                        href={formatWhatsAppUrl(item.number)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/30 bg-[#25D366]/5 px-3 py-1.5 text-xs font-bold text-[#128C7E] transition hover:border-[#25D366] hover:bg-[#25D366]/10"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                        {item.label ? `Chat on WhatsApp (${item.label})` : "Chat on WhatsApp"}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-neutral-200 p-4 transition hover:border-red-200 sm:gap-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700 sm:h-11 sm:w-11">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold sm:text-base">Phone Call</span>
                  <div className="mt-1 flex flex-col gap-1">
                    {displayPhones.map((item, idx) => (
                      <a
                        key={`${item.number}-${idx}`}
                        href={formatTelUrl(item.number)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-red-700 sm:text-sm"
                      >
                        {item.label && (
                          <span className="text-neutral-500">{item.label}:</span>
                        )}
                        <span>{item.number}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-neutral-200 p-4 sm:gap-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 sm:h-11 sm:w-11">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold sm:text-base">Office Address</span>
                  <p className="mt-0.5 text-xs leading-5 text-neutral-600 sm:text-sm sm:leading-6">
                    {settings.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionTitle
              eyebrow="Send an inquiry"
              title="What can we help you source?"
              description={`Complete the fields below. The form prepares an email to ${settings.email} in your email application.`}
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
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm sm:rounded-3xl">
          <iframe
            title="Flash Sourcing Location Map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&output=embed`}
            className="h-64 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </ContentSection>
    </SiteShell>
  );
}
