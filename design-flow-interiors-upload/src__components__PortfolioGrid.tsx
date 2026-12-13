"use client";

import { useState } from "react";
import { categories, projects } from "@/lib/content";
import { ProjectTile } from "./ui";

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {categories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-espresso/20 px-5 text-[0.95rem] transition-colors hover:border-espresso aria-pressed:border-espresso aria-pressed:bg-espresso aria-pressed:text-ivory">
              {c}<span className="text-sm opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>

      <ul key={active} data-stagger className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.slug} className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
            <ProjectTile project={p} sizes="(min-width: 1024px) 390px, (min-width: 640px) 45vw, 92vw" />
          </li>
        ))}
      </ul>
    </>
  );
}
