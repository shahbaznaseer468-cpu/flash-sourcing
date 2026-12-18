"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./icons";

type InquiryFormProps = {
  defaultService?: string;
  defaultProduct?: string;
  freight?: boolean;
  serviceOptions?: string[];
  contactEmail?: string;
  whatsapp?: string;
};

const DEFAULT_SERVICES = [
  "General Inquiry",
  "Sourcing & Services",
  "Clothes",
  "Shoes",
  "Electronics",
  "Hardware",
  "Kitchen Products",
  "Perfumes",
  "Freight Services",
];

export default function InquiryForm({
  defaultService = "",
  defaultProduct = "",
  freight = false,
  serviceOptions = DEFAULT_SERVICES,
  contactEmail = "flashsourcingagency@gmail.com",
  whatsapp = "0322 9344312",
}: InquiryFormProps) {
  const [sent, setSent] = useState(false);

  const digits = whatsapp.replace(/\D/g, "");
  const waUrl = digits.startsWith("0")
    ? `https://wa.me/92${digits.slice(1)}`
    : `https://wa.me/${digits || "923229344312"}`;

  const initialDetails = defaultProduct
    ? `I would like to inquire about: ${defaultProduct}\nQuantity: \nSpecifications / target market: `
    : "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "");
    const company = String(form.get("company") || "");
    const service = String(form.get("service") || "");
    const destination = String(form.get("destination") || "");
    const details = String(form.get("details") || "");
    const subject = encodeURIComponent(
      `Flash Sourcing inquiry: ${service || "General inquiry"}${defaultProduct ? ` - ${defaultProduct}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone / WhatsApp: ${phone}\nCompany: ${company}\nService/product: ${service}\n${freight ? `Destination: ${destination}\n` : ""}\nMessage:\n${details}`
    );
    setSent(true);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold sm:text-sm">
          Full name *
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
            placeholder="Your name"
          />
        </label>
        <label className="block text-xs font-semibold sm:text-sm">
          Email address *
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold sm:text-sm">
          Phone / WhatsApp <span className="font-normal text-neutral-500">(optional)</span>
          <input
            name="phone"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
            placeholder={`e.g. ${whatsapp}`}
          />
        </label>
        <label className="block text-xs font-semibold sm:text-sm">
          Company name <span className="font-normal text-neutral-500">(optional)</span>
          <input
            name="company"
            autoComplete="organization"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
            placeholder="Your company"
          />
        </label>
      </div>
      <label className="block text-xs font-semibold sm:text-sm">
        Product or service required *
        <select
          required
          name="service"
          defaultValue={defaultService}
          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      {freight && (
        <label className="block text-xs font-semibold sm:text-sm">
          Destination
          <input
            name="destination"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
            placeholder="City and country"
          />
        </label>
      )}
      <label className="block text-xs font-semibold sm:text-sm">
        Message and requirements *
        <textarea
          required
          name="details"
          rows={4}
          defaultValue={initialDetails}
          className="mt-1.5 w-full resize-y rounded-lg border border-neutral-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100 sm:py-3"
          placeholder="Tell us about the product, quantity, specifications or shipment..."
        />
      </label>
      <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-5 py-3 text-xs font-bold text-white transition hover:bg-red-800 sm:px-6 sm:py-3.5 sm:text-sm"
        >
          Send Inquiry via Email <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-xs font-bold text-neutral-800 transition hover:border-[#25D366] hover:text-[#128C7E] sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          Chat on WhatsApp
        </a>
      </div>
      {sent && (
        <div
          role="status"
          className="rounded-xl border border-red-100 bg-red-50/50 p-4 text-xs leading-5 text-neutral-700 sm:text-sm sm:leading-6"
        >
          <p className="font-semibold text-neutral-900">
            Your email application should now be open with your formatted inquiry.
          </p>
          <p className="mt-1">
            Please review the details and click <strong>Send</strong> inside your email client.
          </p>
          <p className="mt-2 text-xs text-neutral-500">
            If your email app didn&apos;t open automatically, email{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="font-bold text-red-700 underline"
            >
              {contactEmail}
            </a>{" "}
            or message us on{" "}
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#128C7E] underline"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      )}
      <p className="text-[11px] leading-5 text-neutral-500 sm:text-xs">
        This inquiry form prepares a formatted email to{" "}
        <span className="font-semibold text-neutral-700">{contactEmail}</span>{" "}
        in your device&apos;s email app.
      </p>
    </form>
  );
}
