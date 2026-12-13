import Image from "next/image";
import Link from "next/link";
import { HeroArc } from "@/components/HeroArc";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { ServiceIcon } from "@/components/Brand";
import { CtaBand, Heading, ProjectTile, SampleNote, delay } from "@/components/ui";
import { process, projectBySlug, services } from "@/lib/content";

const featured = ["sage-and-terracotta-residence", "the-emerald-kitchen", "lattice-bedroom-suite"].map((s) => projectBySlug(s)!);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container-page pb-14 pt-14 text-center sm:pb-20 sm:pt-20">
          <h1 className="display mx-auto max-w-5xl text-[3.1rem] sm:text-7xl lg:text-[6.2rem]">
            <span className="rise-line"><span>Rooms that flow</span></span>{" "}
            <span className="rise-line"><em className="text-balance">with the way you live</em></span>
          </h1>
          <p className="enter mx-auto mt-6 max-w-xl text-lg text-walnut [animation-delay:500ms]">
            Design Flow is a Lagos interior design studio. We plan, design and build calm, characterful homes, from a single living room to the whole house.
          </p>
          <div className="enter mt-9 flex flex-col items-center justify-center gap-3 [animation-delay:650ms] sm:flex-row">
            <Link href="/contact" className="btn-dark w-full sm:w-auto">Book a consultation</Link>
            <Link href="/portfolio" className="btn-light w-full sm:w-auto">See our work</Link>
          </div>
        </div>
        <HeroArc />
      </section>

      <Marquee />

      {/* Studio introduction */}
      <section className="container-page grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p data-reveal="up" className="display text-[2rem] leading-[1.18] sm:text-[2.7rem]">
            We believe a home should feel easy to be in. So we start with how you live: where the light falls, where people gather, where things get put down. Then we make it beautiful.
          </p>
          <dl data-stagger className="mt-12 grid grid-cols-3 gap-6 border-t border-sand pt-8">
            <div data-reveal="up"><dt className="text-sm text-walnut">Founded</dt><dd className="display mt-1 text-4xl">2014</dd></div>
            <div data-reveal="up"><dt className="text-sm text-walnut">Projects</dt><dd data-count="120" data-suffix="+" className="display mt-1 text-4xl tabular-nums">120+</dd></div>
            <div data-reveal="up"><dt className="text-sm text-walnut">Client rating</dt><dd data-count="4.9" data-decimals="1" data-suffix="/5" className="display mt-1 text-4xl tabular-nums">4.9/5</dd></div>
          </dl>
          <div data-reveal="up" style={delay(3)}><Link href="/about" className="link-line mt-8">Meet the studio</Link></div>
        </div>
        <div className="relative mx-auto w-full max-w-lg pb-24 sm:pb-28">
          <div data-reveal="curtain" className="relative aspect-[3/2] overflow-hidden rounded-t-[999px]">
            <Image data-parallax="0.06" src="/images/projects/sage-lounge.jpg" alt="Open-plan lounge with a curved cream sofa and warm evening light" fill sizes="(min-width: 1024px) 512px, 90vw" className="object-cover" />
          </div>
          <div data-reveal="up" style={delay(4)} className="absolute -bottom-2 right-0 w-[46%] border-[6px] border-plaster">
            <div data-reveal="curtain" style={delay(5)} className="relative aspect-[10/9] overflow-hidden">
              <Image src="/images/projects/glow-lounge.jpg" alt="Overhead view of a beige sectional sofa with glowing under-lighting" fill sizes="(min-width: 1024px) 240px, 42vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="bg-ivory">
        <div className="container-page py-20 sm:py-28">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Heading id="services-title" lines={["What we do", "from plan to placement"]} />
            <div data-reveal="up" style={delay(1)}><Link href="/services" className="link-line">All services and packages</Link></div>
          </div>
          <ul data-stagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.title} data-reveal="up" className="group border-t border-sand py-9 sm:pr-10">
                <ServiceIcon name={s.icon} className="h-11 w-11 text-brass-deep transition-transform duration-700 ease-[var(--ease-flow)] group-hover:-translate-y-1 group-hover:rotate-[-6deg]" />
                <h3 className="display mt-5 text-[1.9rem] leading-tight">{s.title}</h3>
                <p className="mt-2 max-w-sm text-walnut">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured work */}
      <section aria-labelledby="work-title" className="container-page py-20 sm:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Heading id="work-title" lines={["Selected work", "across Lagos"]} />
          <div data-reveal="up" style={delay(1)}><Link href="/portfolio" className="link-line">View the full portfolio</Link></div>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProjectTile project={featured[0]} sizes="(min-width: 1024px) 680px, 92vw" aspect="aspect-[4/5]" />
          </div>
          <div data-stagger className="grid gap-y-14 sm:grid-cols-2 sm:gap-x-8 lg:col-span-5 lg:grid-cols-1 lg:pt-40">
            <div><ProjectTile project={featured[1]} sizes="(min-width: 1024px) 470px, (min-width: 640px) 45vw, 92vw" aspect="aspect-[4/3]" /></div>
            <div><ProjectTile project={featured[2]} sizes="(min-width: 1024px) 470px, (min-width: 640px) 45vw, 92vw" aspect="aspect-[4/3]" /></div>
          </div>
        </div>
        <div data-reveal="fade" className="mt-10"><SampleNote>Projects are sample case studies; photography is sample imagery for this demonstration.</SampleNote></div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="border-y border-sand">
        <div className="container-page py-20 sm:py-28">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Heading id="process-title" lines={["How a project", "comes together"]} />
            <div data-reveal="up" style={delay(1)}><Link href="/process" className="link-line">Our process in detail</Link></div>
          </div>
          <span data-reveal="line" aria-hidden="true" className="mt-14 hidden h-px origin-left bg-brass lg:block [transition-duration:1800ms!important]" />
          <ol data-stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5 lg:gap-8">
            {process.map((step, i) => (
              <li key={step.title} data-reveal="up" className="relative">
                <span className="display block text-6xl text-brass">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-[0.95rem] text-walnut">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="h-20 sm:h-28" />
      <Testimonials />
      <div className="h-20 sm:h-28" />
      <CtaBand />
    </>
  );
}
