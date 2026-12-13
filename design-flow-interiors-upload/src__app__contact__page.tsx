import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PageIntro } from "@/components/ui";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = { title: "Book a consultation", description: "Book an interior design consultation with Design Flow in Lagos." };

export default function ContactPage() {
  return (
    <>
      <PageIntro lines={["Let's talk", "about your space"]} intro="Tell us a little about your home and we'll call you within one working day to arrange a consultation visit." />

      <section className="container-page grid gap-16 pb-24 sm:pb-32 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="enter [animation-delay:650ms]"><ConsultationForm /></div>

        <aside aria-label="Studio details" className="lg:border-l lg:border-sand lg:pl-14">
          <div data-reveal="curtain" className="relative aspect-[4/3] overflow-hidden rounded-t-[999px]">
            <Image src="/images/projects/sunlit-living.jpg" alt="Sunlit living room with a cream sofa, orange cushions and framed art" fill sizes="(min-width: 1024px) 380px, 92vw" className="object-cover" />
          </div>
          <ul data-stagger className="mt-10 space-y-6">
            <li data-reveal="up" className="flex gap-4">
              <MapPin size={20} className="mt-1 shrink-0 text-brass-deep" aria-hidden="true" />
              <div><h2 className="font-semibold">Studio</h2><p className="text-walnut">{fullAddress}</p></div>
            </li>
            <li data-reveal="up" className="flex gap-4">
              <Phone size={20} className="mt-1 shrink-0 text-brass-deep" aria-hidden="true" />
              <div><h2 className="font-semibold">Phone</h2><a href={`tel:${site.phoneDial}`} className="text-walnut underline-offset-4 hover:underline">{site.phoneDisplay}</a></div>
            </li>
            <li data-reveal="up" className="flex gap-4">
              <Mail size={20} className="mt-1 shrink-0 text-brass-deep" aria-hidden="true" />
              <div><h2 className="font-semibold">Email</h2><a href={`mailto:${site.email}`} className="break-all text-walnut underline-offset-4 hover:underline">{site.email}</a></div>
            </li>
            <li data-reveal="up" className="flex gap-4">
              <Clock size={20} className="mt-1 shrink-0 text-brass-deep" aria-hidden="true" />
              <div>
                <h2 className="font-semibold">Opening hours</h2>
                {site.hours.map((h) => <p key={h.days} className="text-walnut">{h.days}: {h.time}</p>)}
              </div>
            </li>
          </ul>
          <p className="mt-8 text-sm text-walnut">Contact details are placeholders for this demonstration.</p>
        </aside>
      </section>
    </>
  );
}
