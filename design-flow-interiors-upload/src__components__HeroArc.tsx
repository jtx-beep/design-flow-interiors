import Image from "next/image";
import type { CSSProperties } from "react";

const cards = [
  { src: "/images/projects/glow-living.jpg", alt: "Warm living room at dusk with a low cream sofa and candlelight" },
  { src: "/images/projects/emerald-kitchen.jpg", alt: "Emerald kitchen with a marble island and brass lantern" },
  { src: "/images/projects/sage-living.jpg", alt: "Living room with a curved sage sofa and terracotta armchair" },
  { src: "/images/projects/gallery-house.jpg", alt: "Long open-plan lounge and dining room under glowing stepped ceilings" },
  { src: "/images/projects/monochrome-dining.jpg", alt: "Grey sofa with mustard dining chairs and a black fluted wall" },
];

/**
 * Five rooms laid along an arch. On load they rise into place from the centre outwards;
 * as the visitor scrolls (--p from Motion.tsx) the fan opens wider, like samples spread across a table.
 */
export function HeroArc() {
  return (
    <div data-progress="page" className="relative mx-auto flex max-w-[1240px] items-start justify-center gap-3 px-3 pb-6 sm:gap-4 sm:pb-32 lg:gap-6">
      {cards.map((card, i) => {
        const k = i - 2; // -2 … 2, centre is 0
        const outer = {
          transform: `translateY(calc(${k * k * 1.6}rem * (1 + var(--p, 0) * 1.6) - var(--p, 0) * 2rem)) rotate(calc(${k * 4}deg * (1 + var(--p, 0) * 1.4)))`,
        } as CSSProperties;
        return (
          <div key={card.src} style={outer} className={`w-[31vw] shrink-0 will-change-transform sm:w-[18vw] lg:w-[220px] ${Math.abs(k) === 2 ? "hidden sm:block" : ""}`}>
            <div
              style={{ animationDelay: `${350 + Math.abs(k) * 160}ms` }}
              className="arc-card relative aspect-[3/4] overflow-hidden rounded-[999px_999px_18px_18px] bg-sand shadow-[0_30px_60px_-30px_rgba(42,33,27,0.45)]"
            >
              <Image src={card.src} alt={card.alt} fill priority={Math.abs(k) <= 1} sizes="(min-width: 1024px) 220px, (min-width: 640px) 18vw, 31vw" className="object-cover" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
