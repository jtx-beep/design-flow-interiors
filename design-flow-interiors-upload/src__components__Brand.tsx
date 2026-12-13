import type { ServiceIconName } from "@/lib/content";

/**
 * Design Flow logo, redrawn as a vector from the studio's signage mock-up:
 * a brass roofline with a pendant lamp beside the "DF" monogram, then the wordmark.
 * Replace with the studio's original vector logo file when available.
 */
export function LogoMark({ className = "h-11 w-11", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ink = tone === "dark" ? "#2a211b" : "#faf6f0";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* roofline */}
      <path d="M30 18 L46 6 L60 18 V52" fill="none" stroke="#a67c45" strokeWidth="1.6" strokeLinejoin="round" />
      {/* pendant lamp */}
      <path d="M52 14 V30" stroke="#a67c45" strokeWidth="1.2" />
      <path d="M47 35 a5 5 0 0 1 10 0 Z" fill="#a67c45" />
      {/* monogram */}
      <text x="4" y="50" fontFamily="var(--font-display), serif" fontSize="40" fill={ink}>D</text>
      <text x="24" y="50" fontFamily="var(--font-display), serif" fontSize="34" fill={ink}>F</text>
      {/* the flow swoosh */}
      <path d="M2 44 C 14 34, 26 46, 40 30" fill="none" stroke="#a67c45" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const main = tone === "dark" ? "text-espresso" : "text-ivory";
  const sub = tone === "dark" ? "text-walnut" : "text-ivory/70";
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark tone={tone} className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-mark text-[1.05rem] font-semibold tracking-[0.18em] ${main}`}>DESIGN FLOW</span>
        <span className={`mt-1.5 font-mark text-[0.55rem] tracking-[0.32em] ${sub}`}>INTERIOR DESIGN</span>
      </span>
    </span>
  );
}

/** Fine line icons drawn for the services, in the spirit of architectural drawings. */
export function ServiceIcon({ name, className = "h-10 w-10" }: { name: ServiceIconName; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {name === "plan" && (
        <g {...common}>
          <rect x="6" y="8" width="36" height="32" />
          <path d="M22 8v14M22 28v12M22 22h8M6 24h10M34 22v18" />
          <path d="M16 24a6 6 0 0 1 6-6" strokeDasharray="2 2" />
        </g>
      )}
      {name === "lamp" && (
        <g {...common}>
          <path d="M24 4v12" />
          <path d="M12 28a12 12 0 0 1 24 0Z" />
          <path d="M20 28a4 4 0 0 0 8 0" />
          <path d="M18 36l-2 4M24 37v5M30 36l2 4" />
        </g>
      )}
      {name === "chair" && (
        <g {...common}>
          <path d="M12 26V12a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v14" />
          <path d="M8 26h32v8H8z" />
          <path d="M11 34v8M37 34v8M14 26v-6h20v6" />
        </g>
      )}
      {name === "kitchen" && (
        <g {...common}>
          <path d="M6 24h36v18H6z" />
          <path d="M24 24v18M10 30h4M34 30h4" />
          <path d="M30 24V12a4 4 0 0 0-8 0" />
          <circle cx="12" cy="16" r="3" />
          <path d="M12 19v5" />
        </g>
      )}
      {name === "swatch" && (
        <g {...common}>
          <rect x="6" y="10" width="14" height="30" rx="1" />
          <path d="M20 14l10-4 8 22-18 7" />
          <path d="M6 20h14M6 30h14" />
          <circle cx="13" cy="35" r="1.5" />
        </g>
      )}
      {name === "keys" && (
        <g {...common}>
          <circle cx="16" cy="16" r="8" />
          <circle cx="16" cy="16" r="2.5" />
          <path d="M22 22l18 18M32 32l4-4M36 36l3-3" />
        </g>
      )}
    </svg>
  );
}
