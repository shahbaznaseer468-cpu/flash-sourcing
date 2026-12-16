import type { SVGProps } from "react";

/**
 * Official WhatsApp logo icon (SVG).
 * You can customize size/color via className (e.g., "h-7 w-7 text-white").
 */
export function WhatsAppIcon({ className = "h-6 w-6", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16.001c0 2.349.615 4.641 1.784 6.66L2.667 29.333l6.835-1.762a13.27 13.27 0 0 0 6.502 1.696h.005c7.363 0 13.333-5.97 13.333-13.333 0-3.562-1.387-6.912-3.906-9.431a13.247 13.247 0 0 0-9.432-3.836Zm0 24.337h-.004a11.04 11.04 0 0 1-5.631-1.542l-.404-.24-4.185 1.079 1.117-4.08-.263-.419a11.02 11.02 0 0 1-1.693-5.868c0-6.096 4.96-11.056 11.062-11.056 2.953 0 5.73 1.151 7.817 3.241a10.988 10.988 0 0 1 3.237 7.819c0 6.097-4.96 11.066-11.053 11.066Zm6.068-8.282c-.332-.166-1.967-.97-2.272-1.081-.305-.111-.526-.166-.748.166-.222.333-.859 1.082-1.053 1.304-.194.222-.388.25-.72.083-.332-.166-1.404-.518-2.674-1.65-.988-.882-1.656-1.97-1.85-2.303-.194-.333-.021-.513.146-.678.15-.149.332-.388.498-.582.166-.194.222-.333.332-.555.111-.222.056-.416-.027-.582-.083-.166-.748-1.803-1.025-2.469-.27-.648-.544-.56-.748-.571-.194-.01-.416-.012-.637-.012-.222 0-.582.083-.887.416-.305.333-1.164 1.138-1.164 2.774s1.192 3.218 1.358 3.44c.166.222 2.346 3.582 5.683 5.023.794.343 1.414.548 1.897.701.797.253 1.522.217 2.096.132.639-.095 1.967-.804 2.244-1.581.277-.777.277-1.443.194-1.581-.083-.139-.305-.222-.637-.388Z" />
    </svg>
  );
}

/**
 * Custom Global Sourcing & Freight Emblem for the Home Hero (replaces the old "SALE" photo).
 */
export function HeroSourcingEmblem({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Global product sourcing and freight logistics illustration"
      className={className}
    >
      {/* Background circle */}
      <circle cx="200" cy="200" r="184" fill="#171717" />
      <circle cx="200" cy="200" r="158" stroke="#DC2626" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="8 8" />
      <circle cx="200" cy="200" r="122" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1.5" />

      {/* Globe meridians / parallels */}
      <ellipse cx="200" cy="200" rx="88" ry="88" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
      <ellipse cx="200" cy="200" rx="44" ry="88" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
      <path d="M112 200H288" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
      <path d="M124 156H276" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />
      <path d="M124 244H276" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />

      {/* Central Sourcing Box / Container */}
      <path d="M200 132L258 164V232L200 264L142 232V164L200 132Z" fill="#B91C1C" />
      <path d="M200 132L258 164L200 196L142 164L200 132Z" fill="#EF4444" />
      <path d="M200 196V264L258 232V164L200 196Z" fill="#991B1B" />
      <path d="M170 148L228 180" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />

      {/* Lightning / Flash accent badge */}
      <circle cx="288" cy="120" r="30" fill="#FFFFFF" />
      <path d="M291 103L277 123H288L285 137L299 117H288L291 103Z" fill="#B91C1C" />

      {/* Shipping / Freight orbit nodes */}
      <circle cx="104" cy="144" r="18" fill="#262626" stroke="#EF4444" strokeWidth="2.5" />
      <path d="M97 144L102 149L112 139" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="296" cy="264" r="20" fill="#262626" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="2" />
      <path d="M288 264H304M299 259L304 264L299 269" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="114" cy="272" r="14" fill="#DC2626" />
      <circle cx="114" cy="272" r="5" fill="#FFFFFF" />
    </svg>
  );
}

export function MenuIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function CloseIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
