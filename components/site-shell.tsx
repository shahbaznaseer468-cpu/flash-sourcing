"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";

const email = "flashsourcingagency@gmail.com";
const phoneDisplay = "0322 9344312";
const phoneInternational = "+92 322 9344312";
const phoneHref = "tel:+923229344312";
const waLink = "https://wa.me/923229344312";

const navItems = [
  ["Home", "/"],
  ["Sourcing & Services", "/sourcing-services"],
  ["Clothes", "/clothes"],
  ["Shoes", "/shoes"],
  ["Electronics", "/electronics"],
  ["Hardware", "/hardware"],
  ["Kitchen", "/kitchen"],
  ["Freight", "/freight"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-neutral-950 px-4 py-2 text-center text-xs font-medium text-white">
        Your sourcing partner for product discovery and freight coordination
        <span className="mx-2 hidden text-red-400 sm:inline">•</span>
        <span className="hidden sm:inline">Call / WhatsApp: {phoneDisplay}</span>
      </div>

      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Flash Sourcing home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-700 text-xl font-black text-white shadow-sm">
              F
            </span>
            <span>
              <span className="block text-base font-black leading-tight tracking-tight sm:text-lg">
                FLASH <span className="text-red-700">SOURCING</span>
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.17em] text-neutral-500 sm:block">
                Source smart. Ship confidently.
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-xs font-semibold text-neutral-700 xl:flex">
            {navItems.map(([label, href]) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`shrink-0 transition hover:text-red-700 ${
                    isActive ? "font-bold text-red-700" : ""
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="shrink-0 rounded-lg bg-red-700 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-red-800 sm:px-5 sm:text-sm"
            >
              Request a Quote <span aria-hidden="true">↗</span>
            </Link>

            {/* Mobile & Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 transition hover:border-red-700 hover:text-red-700 xl:hidden"
            >
              {mobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Collapsible Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-neutral-100 bg-white px-4 py-4 shadow-lg xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {navItems.map(([label, href]) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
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
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="text-lg font-black">
            FLASH <span className="text-red-700">SOURCING</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-neutral-500">
            Product sourcing and freight coordination for businesses exploring
            opportunities in China.
          </p>
        </div>
        <div>
          <h2 className="font-extrabold">Explore</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-neutral-600">
            <Link href="/" className="hover:text-red-700">Home</Link>
            <Link href="/sourcing-services" className="hover:text-red-700">Sourcing &amp; Services</Link>
            <Link href="/freight" className="hover:text-red-700">Freight Services</Link>
            <Link href="/contact" className="hover:text-red-700">Contact</Link>
          </div>
        </div>
        <div>
          <h2 className="font-extrabold">Product categories</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-neutral-600">
            {navItems.slice(2, 7).map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-red-700">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-extrabold">Get in touch</h2>
          <div className="mt-4 flex flex-col gap-3 break-words text-sm text-neutral-600">
            <a href={`mailto:${email}`} className="break-all hover:text-red-700">
              {email}
            </a>
            <a href={phoneHref} className="hover:text-red-700">
              Phone: {phoneDisplay}
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#128C7E] hover:text-[#25D366]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              WhatsApp: {phoneDisplay} ↗
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-100 px-4 py-5 text-center text-xs text-neutral-500">
        © 2026 Flash Sourcing. All rights reserved.
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with Flash Sourcing on WhatsApp (${phoneDisplay})`}
      title={`WhatsApp: ${phoneDisplay}`}
      className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-4 ring-white/80 transition hover:scale-105 hover:bg-[#20BD5A] sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-neutral-900">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}

export const businessContact = {
  email,
  phoneDisplay,
  phoneInternational,
  phoneHref,
  waLink,
};
