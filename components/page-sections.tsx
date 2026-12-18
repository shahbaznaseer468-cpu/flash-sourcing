import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./icons";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  alt,
  whatsapp = "0322 9344312",
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  whatsapp?: string;
}) {
  const digits = whatsapp.replace(/\D/g, "");
  const waUrl = digits.startsWith("0")
    ? `https://wa.me/92${digits.slice(1)}`
    : `https://wa.me/${digits || "923229344312"}`;

  return (
    <section className="mx-auto max-w-[1600px] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div className="grid overflow-hidden rounded-2xl bg-neutral-100 sm:rounded-3xl lg:grid-cols-2">
        <div className="flex flex-col justify-center p-5 sm:p-10 lg:p-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-700 sm:text-xs">
            {eyebrow}
          </p>
          <h1 className="mt-2.5 text-2xl font-black leading-tight tracking-tight text-neutral-950 sm:mt-4 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-xs leading-6 text-neutral-600 sm:mt-5 sm:text-base sm:leading-7">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-800 sm:px-5 sm:py-3.5 sm:text-sm"
            >
              Request a Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-neutral-900 transition hover:border-[#25D366] hover:text-[#128C7E] sm:py-3.5 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="min-h-48 sm:min-h-72">
          <img
            src={image}
            alt={alt}
            className="h-full max-h-64 w-full object-cover sm:max-h-none sm:min-h-72 lg:min-h-[400px]"
          />
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6 max-w-3xl sm:mb-8">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-red-700 sm:text-xs">
        {eyebrow}
      </p>
      <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-xs leading-6 text-neutral-600 sm:mt-3 sm:text-base sm:leading-7">
          {description}
        </p>
      )}
    </div>
  );
}

export function ContentSection({
  children,
  muted = false,
}: {
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <section className={muted ? "bg-neutral-50 py-10 sm:py-16" : "py-10 sm:py-16"}>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function InfoCard({
  title,
  text,
  number,
}: {
  title: string;
  text: string;
  number?: string;
}) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6">
      {number && (
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-xs font-black text-red-700 sm:h-10 sm:w-10 sm:rounded-xl sm:text-sm">
          {number}
        </span>
      )}
      <h3 className={`${number ? "mt-3 sm:mt-4 " : ""}text-sm font-extrabold sm:text-base`}>
        {title}
      </h3>
      <p className="mt-1.5 text-xs leading-5 text-neutral-600 sm:mt-2 sm:text-sm sm:leading-6">
        {text}
      </p>
    </article>
  );
}
