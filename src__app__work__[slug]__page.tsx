import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/chrome";
import { DeviceShot } from "@/components/Shot";
import { BackIcon, ExternalIcon, WhatsAppIcon } from "@/components/icons";
import { projects, projectBySlug } from "@/data/projects";
import { whatsappLink } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name, description: project.summary, images: [{ url: project.cover.src, width: 2000, height: 1250, alt: project.cover.alt }] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const style = { "--band-bg": project.band.bg, "--band-fg": project.band.fg, "--band-muted": project.band.muted } as React.CSSProperties;

  return (
    <>
      <Header />
      <main id="main">
        <section className="cs-hero" style={style} aria-labelledby="cs-title">
          <div className="wrap">
            <Link href="/#work" className="cs-back"><BackIcon /> All work</Link>
            <h1 id="cs-title" className="cs-title">{project.name}</h1>
            <p className="cs-kind">{project.kind}</p>
            <p className="cs-summary">{project.summary}</p>
            <dl className="cs-facts">
              {project.facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
              <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
            </dl>
            {project.liveUrl && (
              <div className="actions">
                <a href={project.liveUrl} className="btn btn-band" target="_blank" rel="noopener noreferrer">
                  Visit the live site <ExternalIcon />
                </a>
              </div>
            )}
            <div className="cs-cover cs-rise">
              <DeviceShot shot={project.cover} sizes="(min-width: 1240px) 1180px, 94vw" priority />
            </div>
          </div>
        </section>

        <section className="wrap split" aria-labelledby="brief-title">
          <h2 id="brief-title" className="section-title" data-reveal>The brief</h2>
          <div className="prose" data-reveal>
            <p>{project.brief}</p>
            <p className="concept-note">This is a concept build: the brand is invented, so I could show the full range of what I build. Everything on it works.</p>
          </div>
        </section>

        <section className="wrap split" aria-labelledby="built-title">
          <h2 id="built-title" className="section-title" data-reveal>What I built</h2>
          <div className="built">
            {project.built.map((group, i) => (
              <div key={group.title} className="built-group" data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
                <h3>{group.title}</h3>
                <ul>
                  {group.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap" aria-labelledby="screens-title">
          <h2 id="screens-title" className="section-title screens-title" data-reveal>Screens</h2>
          <div className="screens">
            {project.screens.map((s, i) => (
              <div key={s.src} className={`shot-cell shot-cell-${s.device}`} data-reveal style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <DeviceShot
                shot={s}
                caption
                sizes={s.device === "desktop" ? "(min-width: 1240px) 1180px, 94vw" : s.device === "tablet" ? "(min-width: 900px) 40vw, 60vw" : "(min-width: 900px) 22vw, 44vw"}
              />
              </div>
            ))}
          </div>
        </section>

        <section className="wrap cs-next" aria-label="Next steps">
          <div className="cs-next-card" data-reveal>
            <p>Want something like this for your business?</p>
            <a href={whatsappLink} className="btn btn-accent" target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Message me on WhatsApp</a>
          </div>
          <Link href={`/work/${next.slug}`} className="cs-next-link" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <span className="cs-next-label">Next project</span>
            <span className="cs-next-name">{next.name}</span>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
