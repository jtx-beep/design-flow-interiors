import Link from "next/link";
import { Logo } from "./Brand";
import { fullAddress, nav, site } from "@/lib/site";
import { services } from "@/lib/content";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-espresso text-ivory/70">
      <div className="container-page grid gap-12 pb-10 pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="Design Flow, home" className="inline-block rounded"><Logo tone="light" /></Link>
          <p className="mt-6 max-w-xs">{site.tagline} Interior design for homes across Lagos and Nigeria.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ivory">Studio</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-ivory">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ivory">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 5).map((s) => <li key={s.title}><Link href="/services" className="hover:text-ivory">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ivory">Visit the studio</h2>
          <address className="mt-4 space-y-2.5 not-italic">
            <p>{fullAddress}</p>
            <p><a href={`tel:${site.phoneDial}`} className="hover:text-ivory">{site.phoneDisplay}</a></p>
            <p><a href={`mailto:${site.email}`} className="break-all hover:text-ivory">{site.email}</a></p>
          </address>
        </div>
      </div>

      {/* The studio's name set large, as the closing gesture of every page */}
      <div aria-hidden="true" className="container-page select-none">
        <p data-reveal="up" className="display -mb-[0.18em] whitespace-nowrap [transition-duration:1600ms!important] text-center text-[clamp(4.5rem,17vw,15rem)] leading-none text-ivory/[0.09]">
          Design Flow
        </p>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-ivory/55 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.fullName}, Lagos.</p>
          <p>Demonstration website. Contact details, projects and testimonials are samples; photography is sample imagery.</p>
        </div>
      </div>
    </footer>
  );
}
