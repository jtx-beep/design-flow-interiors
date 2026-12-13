import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, Heading, PageIntro, delay } from "@/components/ui";

export const metadata: Metadata = { title: "The studio", description: "Meet Design Flow, an interior design studio in Lagos designing calm, characterful homes since 2014." };

const beliefs = [
  { title: "Live first, look second", text: "We study how you use each room before choosing a single finish. Beautiful rooms that don't work don't last." },
  { title: "Light is a material", text: "Every scheme includes a lighting plan. The same room should feel bright at breakfast and soft at midnight." },
  { title: "Made for this climate", text: "We specify fabrics, finishes and joinery that cope with Lagos heat and humidity, so your home still looks good in ten years." },
  { title: "No surprises", text: "You approve visuals, budgets and timelines in writing before anything is bought or built." },
];

const team = [
  { initials: "AO", name: "Sample founder", role: "Founder & principal designer" },
  { initials: "TN", name: "Sample designer", role: "Senior interior designer" },
  { initials: "KE", name: "Sample manager", role: "Projects & site manager" },
  { initials: "FB", name: "Sample stylist", role: "Furniture & styling lead" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro lines={["A small studio", "with a careful eye"]} intro="Design Flow was founded in Lagos in 2014. Today we're a team of designers, project managers and stylists who see every home through from first sketch to final cushion." />

      <section className="container-page grid gap-6 sm:grid-cols-[1.3fr_1fr]">
        <div data-reveal="curtain" className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] sm:aspect-auto sm:min-h-[560px]">
          <Image data-parallax="0.05" src="/images/projects/sage-living.jpg" alt="Living room with a curved sage sofa and walnut slatted wall" fill sizes="(min-width: 640px) 56vw, 92vw" className="object-cover" priority />
        </div>
        <div className="grid gap-6">
          <div data-reveal="curtain" style={delay(2)} className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
            <Image src="/images/projects/timber-kitchen.jpg" alt="Kitchen with a walnut slatted canopy over a white quartz island" fill sizes="(min-width: 640px) 40vw, 92vw" className="object-cover" />
          </div>
          <div data-reveal="curtain" style={delay(4)} className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
            <Image src="/images/projects/lattice-bedroom.jpg" alt="Bedroom with a backlit lattice headboard wall" fill sizes="(min-width: 640px) 40vw, 92vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Heading lines={["Our story", "began with one room"]} />
        <div data-reveal="up" style={delay(1)} className="max-w-2xl space-y-5 text-lg text-walnut">
          <p>Our founder redesigned a friend&rsquo;s cramped living room in Surulere as a favour. Word spread, one room became twenty, and Design Flow was born.</p>
          <p>We&rsquo;ve kept that first-room attitude. Every project, from a studio apartment to a forest retreat, gets the same attention to how people really live: where the morning sun lands, where the children do homework, where guests end up gathering.</p>
          <p>We work across Lagos and the rest of Nigeria, with a network of trusted carpenters, upholsterers, electricians and stoneworkers we&rsquo;ve built up over a decade.</p>
        </div>
      </section>

      <section aria-labelledby="beliefs-title" className="bg-ivory">
        <div className="container-page py-20 sm:py-28">
          <Heading id="beliefs-title" lines={["What we believe", "about good rooms"]} />
          <ul data-stagger className="mt-14 grid gap-x-12 sm:grid-cols-2">
            {beliefs.map((b) => (
              <li key={b.title} data-reveal="up" className="border-t border-sand py-9">
                <h3 className="display text-[1.9rem] leading-tight">{b.title}</h3>
                <p className="mt-3 max-w-md text-walnut">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-title" className="container-page py-20 sm:py-28">
        <Heading id="team-title" lines={["The people", "behind the drawings"]} />
        <p data-reveal="up" className="mt-5 max-w-lg text-walnut">Team members shown are sample profiles for this demonstration.</p>
        <ul data-stagger className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {team.map((m) => (
            <li key={m.initials} data-reveal="up">
              <div className="flex aspect-[3/4] items-center justify-center rounded-t-[999px] bg-sand">
                <span className="display text-6xl text-walnut/70" aria-hidden="true">{m.initials}</span>
              </div>
              <h3 className="mt-4 font-semibold">{m.name}</h3>
              <p className="text-[0.95rem] text-walnut">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
