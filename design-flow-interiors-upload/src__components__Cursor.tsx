"use client";

import { useEffect, useRef } from "react";

/** A soft "View project" disc that trails the pointer over project images (mouse and trackpad only). */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const label = el.querySelector("span")!;
    let x = -200, y = -200, cx = -200, cy = -200, raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      const text = target?.getAttribute("data-cursor") ?? "";
      el.dataset.on = text ? "1" : "";
      if (text) label.textContent = text;
    };
    const tick = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="cursor-dot pointer-events-none fixed left-0 top-0 z-[70]">
      <span className="absolute flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/90 text-center text-[0.8rem] font-semibold leading-tight text-ivory" />
    </div>
  );
}
