import type { ReactNode } from "react";
import Link from "next/link";
import { WhatsAppIcon } from "./icons";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  alt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="mx-auto max-w-[1600px] px-4 pt-6 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-neutral-100 lg:grid-cols-2">
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-700">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
            {description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-lg bg-red-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-red-800"
            >
              Request a Quote ↗
            </Link>
            <a
              href="https://wa.me/923229344312"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3.5 text-sm font-bold text-neutral-900 transition hover:border-[#25D366] hover:text-[#128C7E]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp (0322 9344312) ↗
            </a>
          </div>
        </div>
        <div className="min-h-60 sm:min-h-80">
          <img
            src={image}
            alt={alt}
            className="h-full min-h-60 w-full object-cover sm:min-h-80 lg:min-h-[420px]"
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
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-700">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 leading-7 text-neutral-600">{description}</p>}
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
    <section className={muted ? "bg-neutral-50 py-12 sm:py-16" : "py-12 sm:py-16"}>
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
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
      {number && (
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-sm font-black text-red-700">
          {number}
        </span>
      )}
      <h3 className={`${number ? "mt-4 " : ""}font-extrabold`}>{title}</h3>
      <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
    </article>
  );
}
