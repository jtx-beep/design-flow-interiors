import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageIntro } from "@/components/ui";
import { process } from "@/lib/content";

export const metadata: Metadata = { title: "Our process", description: "How a Design Flow project works, from first consultation to the final reveal." };

const stepImages = [
  "/images/projects/sunlit-living.jpg",
  "/images/projects/sage-lounge.jpg",
  "/images/projects/monochrome-dining.jpg",
  "/images/projects/gallery-house.jpg",
  "/images/projects/glow-living.jpg",
];

export default function ProcessPage() {
  return (
    <>
      <PageIntro lines={["Five steps", "from idea to home"]} intro="A clear process means you always know what's happening, what's next and what it costs. Here's how a full project unfolds." />

      <section aria-label="Process steps" className="container-page pb-20 sm:pb-28">
        <ol data-progress="draw" className="relative">
          {/* the line that joins the steps */}
          <span aria-hidden="true" className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-sand sm:left-[2.1rem]" />
          <span aria-hidden="true" style={{ transform: "scaleY(var(--p, 0))" }} className="absolute bottom-0 left-[1.4rem] top-0 w-px origin-top bg-brass sm:left-[2.1rem]" />
          {process.map((step, i) => (
            <li key={step.title} className="relative grid gap-8 pb-16 pl-16 last:pb-0 sm:pl-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              <span data-reveal="up" className="display absolute left-0 top-0 flex size-11 items-center justify-center rounded-full border border-brass bg-plaster text-2xl text-brass-deep sm:size-[4.25rem] sm:text-4xl">
                {i + 1}
              </span>
              <div data-reveal="up" className="sm:pt-3">
                <h2 className="display text-[2.4rem] leading-tight sm:text-5xl">{step.title}</h2>
                <p className="mt-4 max-w-lg text-lg">{step.text}</p>
                <p className="mt-3 max-w-lg text-walnut">{step.detail}</p>
              </div>
              <div data-reveal="curtain" style={{ "--i": 2 } as React.CSSProperties} className={`relative aspect-[16/10] overflow-hidden ${i % 2 ? "rounded-tl-[120px]" : "rounded-tr-[120px]"}`}>
                <Image data-parallax="0.05" src={stepImages[i]} alt="" fill sizes="(min-width: 1024px) 520px, 80vw" className="object-cover" />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
