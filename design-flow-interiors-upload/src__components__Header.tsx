"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Brand";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) {
        setTucked(y > last && y > 320);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) { setOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className={`sticky top-0 z-50 bg-plaster transition-[border-color,translate] duration-500 ease-[var(--ease-flow)] ${tucked && !open ? "-translate-y-full" : ""} ${scrolled || open ? "border-b border-sand" : "border-b border-transparent"}`}>
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label="Design Flow, home" className="rounded">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative py-2 text-[0.95rem] text-walnut transition-colors duration-300 hover:text-espresso aria-[current=page]:text-espresso after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/contact" className="btn-dark hidden min-h-11 px-6 lg:inline-flex">Book a consultation</Link>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:border-espresso lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-plaster lg:hidden">
        <nav aria-label="Mobile" className="container-page flex flex-col pb-10 pt-6">
          {nav.map((item, i) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}
              style={{ animationDelay: `${60 + i * 60}ms` }}
              className="enter display flex min-h-16 items-center border-b border-sand text-[2.2rem] text-espresso aria-[current=page]:italic">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" style={{ animationDelay: "420ms" }} className="enter btn-dark mt-10 w-full">Book a consultation</Link>
        </nav>
      </div>
    </>
  );
}
