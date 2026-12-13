import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/content";

/** Stagger position for a scroll reveal (each step adds 90ms). */
export const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Two-line display heading: the second line set in italic, as in the studio's references.
 * Page titles (h1) rise line by line on load; section headings reveal as they scroll into view.
 */
export function Heading({ lines, as: Tag = "h2", id, className = "" }: { lines: [string, string?]; as?: "h1" | "h2"; id?: string; className?: string }) {
  if (Tag === "h1") {
    return (
      <h1 id={id} className={`display text-[2.6rem] sm:text-6xl ${className}`}>
        <span className="rise-line"><span>{lines[0]}</span></span>{" "}
        {lines[1] && <span className="rise-line"><em className="text-balance italic">{lines[1]}</em></span>}
      </h1>
    );
  }
  return (
    <h2 id={id} data-reveal="up" className={`display text-[2.6rem] sm:text-6xl ${className}`}>
      {lines[0]}{" "}
      {lines[1] && <em className="block text-balance italic">{lines[1]}</em>}
    </h2>
  );
}

export function PageIntro({ lines, intro, children }: { lines: [string, string?]; intro: string; children?: React.ReactNode }) {
  return (
    <section className="container-page pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
      <Heading as="h1" lines={lines} className="mx-auto max-w-4xl text-[3rem] sm:text-7xl" />
      <p className="enter mx-auto mt-6 max-w-xl text-lg text-walnut [animation-delay:450ms]">{intro}</p>
      {children && <div className="enter [animation-delay:600ms]">{children}</div>}
    </section>
  );
}

export function SampleNote({ children = "Photography shown is sample imagery for this demonstration." }: { children?: React.ReactNode }) {
  return <p className="text-sm text-walnut/90">{children}</p>;
}

/** A project shown as an image with its name and place beneath. The photo opens like a blind as it scrolls in. */
export function ProjectTile({ project, sizes, aspect = "aspect-[4/5]", priority = false }: { project: Project; sizes: string; aspect?: string; priority?: boolean }) {
  const img = project.images[0];
  return (
    <Link href={`/portfolio/${project.slug}`} data-cursor="View project" className="group block">
      <div data-reveal="curtain" className={`relative overflow-hidden bg-sand ${aspect}`}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority}
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-flow)] group-hover:scale-[1.04]" />
      </div>
      <div data-reveal="up" className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="display text-[1.7rem] leading-tight">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{project.title}</span>
        </h3>
        <span className="shrink-0 text-sm text-walnut">{project.category}</span>
      </div>
      <p data-reveal="up" className="mt-1 text-[0.95rem] text-walnut">{project.location}</p>
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="container-page pb-24 pt-4 sm:pb-32">
      <div className="border-t border-sand pt-16 text-center sm:pt-24">
        <Heading lines={["Tell us about", "the space you're dreaming of"]} className="mx-auto max-w-3xl" />
        <p data-reveal="up" style={delay(1)} className="mx-auto mt-6 max-w-lg text-lg text-walnut">A first consultation is the simplest way to start. We'll visit, listen and show you what's possible.</p>
        <div data-reveal="up" style={delay(2)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn-dark">Book a consultation</Link>
          <Link href="/portfolio" className="btn-light">See our work</Link>
        </div>
      </div>
    </section>
  );
}
