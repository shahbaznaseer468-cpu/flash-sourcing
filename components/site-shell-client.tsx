"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";
import type { CategoryConfig, SiteSettings } from "@/lib/catalog";

function toWaUrl(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.startsWith("0")) return `https://wa.me/92${digits.slice(1)}`;
  return `https://wa.me/${digits || "923229344312"}`;
}

function toTelUrl(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.startsWith("0")) return `tel:+92${digits.slice(1)}`;
  return `tel:+${digits || "923229344312"}`;
}

export default function SiteShellClient({
  categories,
  settings,
  children,
}: {
  categories: CategoryConfig[];
  settings: SiteSettings;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waUrl = toWaUrl(settings.whatsapp);
  const phoneNumbers = (settings.contactNumbers || []).filter(
    (c) => c.type === "phone" || c.type === "both"
  );
  const displayPhones =
    phoneNumbers.length > 0
      ? phoneNumbers
      : [{ label: "", number: settings.phone, type: "phone" as const }];
  const displayEmails =
    settings.emails && settings.emails.length > 0 ? settings.emails : [settings.email];

  const navItems: [string, string][] = [
    ["Home", "/"],
    ["Sourcing & Services", "/sourcing-services"],
    ...categories.map((c) => [c.shortName, `/${c.slug}`] as [string, string]),
    ["Freight", "/freight"],
    ["Contact", "/contact"],
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-neutral-900">
      {/* Top Announcement Bar */}
      <div className="bg-neutral-950 px-3 py-1.5 text-center text-[11px] font-medium text-white sm:px-4 sm:py-2 sm:text-xs">
        <span>{settings.announcement}</span>
        <span className="mx-2 hidden text-red-400 sm:inline">•</span>
        <span className="hidden sm:inline">Call / WhatsApp: {settings.phone}</span>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Flash Sourcing home"
          >
            <img
              src="/logo.png"
              alt={settings.companyName}
              className="h-9 w-9 rounded-lg object-contain sm:h-10 sm:w-10"
            />
            <span>
              <span className="block text-sm font-black leading-tight tracking-tight sm:text-base lg:text-lg">
                {settings.companyName}
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-neutral-500 sm:block">
                {settings.tagline}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-neutral-700 xl:flex"
          >
            {navItems.map(([label, href]) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`shrink-0 whitespace-nowrap transition hover:text-red-700 ${
                    isActive ? "font-bold text-red-700" : ""
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-red-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-800 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              Get Quote <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 transition hover:border-red-700 hover:text-red-700 xl:hidden"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-neutral-100 bg-white px-4 py-3 shadow-lg xl:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {navItems.map(([label, href]) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-red-50 font-bold text-red-700"
                        : "text-neutral-700 hover:bg-neutral-50 hover:text-red-700"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-[1600px] gap-7 px-4 py-9 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt={settings.companyName}
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="text-base font-black tracking-tight">
                {settings.companyName}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-5 text-neutral-500 sm:text-sm sm:leading-6">
              Product sourcing and freight coordination for businesses exploring
              opportunities in China.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-extrabold sm:text-base">Explore</h2>
            <div className="mt-3 flex flex-col gap-2.5 text-xs text-neutral-600 sm:text-sm">
              <Link href="/" className="hover:text-red-700">Home</Link>
              <Link href="/sourcing-services" className="hover:text-red-700">Sourcing &amp; Services</Link>
              <Link href="/freight" className="hover:text-red-700">Freight Services</Link>
              <Link href="/contact" className="hover:text-red-700">Contact</Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-extrabold sm:text-base">Product categories</h2>
            <div className="mt-3 flex flex-col gap-2.5 text-xs text-neutral-600 sm:text-sm">
              {categories.map((cat) => (
                <Link key={cat.slug} href={`/${cat.slug}`} className="hover:text-red-700">
                  {cat.shortName}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-extrabold sm:text-base">Get in touch</h2>
            <div className="mt-3 flex flex-col gap-2 break-words text-xs text-neutral-600 sm:text-sm">
              {displayEmails.map((em) => (
                <a key={em} href={`mailto:${em}`} className="break-all hover:text-red-700">
                  {em}
                </a>
              ))}
              {displayPhones.map((item, idx) => (
                <a
                  key={`${item.number}-${idx}`}
                  href={toTelUrl(item.number)}
                  className="hover:text-red-700"
                >
                  {item.label ? `${item.label}: ` : "Phone: "}
                  {item.number}
                </a>
              ))}
              {settings.address && (
                <p className="text-xs text-neutral-500">{settings.address}</p>
              )}
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#128C7E] hover:text-[#25D366]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-2 border-t border-neutral-100 px-4 py-4 text-center text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {settings.companyName}. All rights reserved.</p>
          <Link href="/admin" className="text-neutral-400 hover:text-neutral-700">
            Admin Panel
          </Link>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${settings.companyName} on WhatsApp (${settings.whatsapp})`}
        title={`WhatsApp: ${settings.whatsapp}`}
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/80 transition hover:scale-105 hover:bg-[#20BD5A] sm:bottom-5 sm:right-6 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}
