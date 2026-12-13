"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One observer drives every scroll animation on the site:
 *  - [data-reveal]     gets data-shown when it enters the viewport (see globals.css)
 *  - [data-stagger]    numbers its children (--i) so they reveal one after another
 *  - [data-count]      counts up to its number when revealed
 *  - [data-parallax]   drifts against the scroll (value = strength)
 *  - [data-progress]   receives --p from 0 to 1 ("page": first screen of scrolling, "draw": as it passes through view)
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const countUp = (el: HTMLElement) => {
      const target = parseFloat(el.dataset.count!);
      const decimals = Number(el.dataset.decimals ?? 0);
      const suffix = el.dataset.suffix ?? "";
      if (reduce) return;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1800);
        const eased = 1 - Math.pow(2, -10 * t);
        el.textContent = (target * (t === 1 ? 1 : eased)).toFixed(decimals) + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-shown", "");
          io.unobserve(el);
          if (el.dataset.count) countUp(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) =>
        Array.from(parent.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i % 6))),
      );
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown]), [data-count]:not([data-shown])").forEach((el) => io.observe(el));
    };
    scan();
    const main = document.getElementById("main");
    const mo = new MutationObserver(scan);
    if (main) mo.observe(main, { childList: true, subtree: true });

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) return;
        const offset = (box.top + box.height / 2 - vh / 2) * -Number(el.dataset.parallax);
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)`;
      });
      document.querySelectorAll<HTMLElement>("[data-progress]").forEach((el) => {
        const box = el.getBoundingClientRect();
        const p = el.dataset.progress === "page" ? window.scrollY / vh : (vh * 0.65 - box.top) / box.height;
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    if (!reduce) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
