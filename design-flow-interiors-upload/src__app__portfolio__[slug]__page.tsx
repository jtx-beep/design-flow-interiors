import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CtaBand, ProjectTile, SampleNote, delay } from "@/components/ui";
import { projectBySlug, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = [projects[(idx + 1) % projects.length], projects[(idx + 2) % projects.length]];
  const [hero, ...rest] = project.images;
  const facts = [
    ["Location", project.location],
    ["Scope", project.scope],
    ["Size", project.size],
    ["Completed", project.year],
  ];

  return (
    <>
      <article>
        <header className="container-page pt-10 sm:pt-14">
          <Link href="/portfolio" className="link-line enter text-[0.95rem]"><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="enter text-walnut [animation-delay:100ms]">{project.category}</p>
              <h1 className="display mt-2 text-[3rem] sm:text-7xl"><span className="rise-line"><span>{project.title}</span></span></h1>
              <p className="enter mt-5 max-w-xl text-lg text-walnut [animation-delay:400ms]">{project.summary}</p>
            </div>
            <dl className="enter grid grid-cols-2 gap-x-6 gap-y-5 border-t border-sand pt-6 [animation-delay:550ms]">
              {facts.map(([k, v]) => (
                <div key={k}><dt className="text-sm text-walnut">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container-page mt-12 max-w-5xl sm:mt-16">
          <div data-reveal="curtain" className={`relative overflow-hidden rounded-t-[48px] bg-sand sm:rounded-t-[120px] ${hero.w > hero.h ? "aspect-[3/2]" : "aspect-[4/5] sm:aspect-[16/11]"}`}>
            <Image data-parallax="0.07" src={hero.src} alt={hero.alt} fill priority sizes="(min-width: 1280px) 1240px, 96vw" className="object-cover" />
          </div>
          <div className="mt-3"><SampleNote /></div>
        </div>

        <div className="container-page grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div className="space-y-12">
            {[["The brief", project.brief], ["Our approach", project.approach], ["The result", project.outcome]].map(([h, t]) => (
              <section key={h} data-reveal="up">
                <h2 className="display text-[2.2rem] leading-tight sm:text-5xl">{h}</h2>
                <p className="mt-4 max-w-2xl text-lg text-walnut">{t}</p>
              </section>
            ))}
          </div>

          <aside className="space-y-12">
            <section aria-labelledby="palette-title">
              <h2 id="palette-title" data-reveal="up" className="font-semibold">Palette</h2>
              <ul data-stagger className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(3.75rem,1fr))] gap-3">
                {project.palette.map((c) => (
                  <li key={c.hex} data-reveal="up">
                    <span className="block aspect-[3/4] rounded-t-[999px] border border-espresso/10" style={{ background: c.hex }} />
                    <span className="mt-2 block text-sm font-semibold">{c.name}</span>
                    <span className="block text-xs uppercase text-walnut">{c.hex}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="materials-title">
              <h2 id="materials-title" data-reveal="up" className="font-semibold">Materials</h2>
              <ul data-stagger className="mt-4 border-b border-sand">
                {project.materials.map((m) => <li key={m} data-reveal="up" className="border-t border-sand py-3 text-walnut">{m}</li>)}
              </ul>
            </section>
          </aside>
        </div>

        {rest.length > 0 && (
          <div className="container-page pb-20 sm:pb-28">
            {rest.map((img) => (
              <div key={img.src} data-reveal="curtain" className={`relative mx-auto overflow-hidden bg-sand ${img.w > img.h ? "aspect-[3/2] max-w-5xl" : "aspect-[4/5] max-w-2xl"}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 1024px, 96vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </article>

      <section aria-labelledby="more-title" className="bg-ivory">
        <div className="container-page py-20 sm:py-28">
          <h2 id="more-title" data-reveal="up" className="display text-[2.6rem] sm:text-6xl">More projects</h2>
          <ul data-stagger className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {next.map((p) => (
              <li key={p.slug}><ProjectTile project={p} sizes="(min-width: 640px) 45vw, 92vw" aspect="aspect-[4/3]" /></li>
            ))}
          </ul>
        </div>
      </section>
      <div className="h-20 sm:h-28" />
      <CtaBand />
    </>
  );
}
