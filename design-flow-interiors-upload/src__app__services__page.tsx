import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ServiceIcon } from "@/components/Brand";
import { Faq } from "@/components/Faq";
import { CtaBand, Heading, PageIntro } from "@/components/ui";
import { packages, services } from "@/lib/content";

export const metadata: Metadata = { title: "Services", description: "Full interior design, space planning, lighting, furniture and styling, kitchens and bathrooms, and design & build in Lagos." };

export default function ServicesPage() {
  return (
    <>
      <PageIntro lines={["Everything a room needs", "and nothing it doesn't"]} intro="Choose one service or let us handle the whole project. Every engagement starts with a conversation about how you live." />

      <section aria-label="Services" className="container-page">
        <ul>
          {services.map((s) => (
            <li key={s.title} data-reveal="up" className="grid gap-6 border-t border-sand py-10 sm:py-12 md:grid-cols-[auto_1fr_1fr] md:gap-12">
              <ServiceIcon name={s.icon} className="h-12 w-12 text-brass-deep" />
              <div>
                <h2 className="display text-[2.2rem] leading-tight sm:text-[2.6rem]">{s.title}</h2>
                <p className="mt-3 max-w-md text-lg text-walnut">{s.text}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-walnut">What&rsquo;s included</h3>
                <ul className="mt-3 space-y-2">
                  {s.includes.map((x) => (
                    <li key={x} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-brass-deep" aria-hidden="true" />{x}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="packages-title" className="mt-20 bg-ivory sm:mt-28">
        <div className="container-page py-20 sm:py-28">
          <Heading id="packages-title" lines={["Three ways", "to work with us"]} />
          <p data-reveal="up" className="mt-5 max-w-lg text-walnut">Fees are agreed in writing after your consultation and depend on the size of the space.</p>
          <div data-stagger className="mt-14 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name} data-reveal="up" className={`flex flex-col p-8 sm:p-10 ${p.featured ? "bg-espresso text-ivory" : "border border-sand bg-plaster"}`}>
                {p.featured && <p className="mb-4 text-sm font-semibold text-[#d9b47e]">Most chosen</p>}
                <h3 className="display text-[2.3rem] leading-tight">{p.name}</h3>
                <p className={`mt-3 ${p.featured ? "text-ivory/75" : "text-walnut"}`}>{p.for}</p>
                <p className={`mt-6 border-t pt-6 text-sm font-semibold ${p.featured ? "border-ivory/15" : "border-sand"}`}>{p.timeline}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-3"><Check size={18} className={`mt-1 shrink-0 ${p.featured ? "text-[#d9b47e]" : "text-brass-deep"}`} aria-hidden="true" />{x}</li>
                  ))}
                </ul>
                <Link href={`/contact?package=${encodeURIComponent(p.name)}`} className={`mt-9 ${p.featured ? "btn-ivory" : "btn-dark"}`}>Enquire about {p.name.toLowerCase()}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="container-page grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Heading id="faq-title" lines={["Questions", "we're often asked"]} />
        <div data-reveal="up" style={{ "--i": 1 } as React.CSSProperties}><Faq /></div>
      </section>

      <CtaBand />
    </>
  );
}
