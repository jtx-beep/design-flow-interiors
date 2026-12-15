import Link from "next/link";
import { Header, Footer } from "@/components/chrome";
import { DeviceShot } from "@/components/Shot";
import { WhatsAppIcon, PhoneIcon, MailIcon, ExternalIcon } from "@/components/icons";
import { projects, type Project } from "@/data/projects";
import { site, whatsappLink, phoneLink, emailLink } from "@/data/site";

const services = [
  { title: "Online stores", text: "Product pages with sizes and colours, Paystack checkout, order tracking, and an admin to run it all." },
  { title: "Business websites", text: "Restaurants, salons, clinics and studios. A clear site that answers customers' questions and gets them to call." },
  { title: "Bookings and enquiries", text: "Reservation and consultation forms that arrive in your WhatsApp or inbox, already filled in." },
  { title: "Content you control", text: "Change prices, photos, text and seasonal looks yourself, without waiting on a developer." },
];

const steps = [
  { title: "We talk", text: "Tell me about your business on WhatsApp or a call. I ask what the site has to do, then send a clear quote." },
  { title: "You see the design", text: "You see the look and the main pages before the build is final, so changes are cheap." },
  { title: "I build it", text: "You test it on your own phone as it comes together, and we refine it." },
  { title: "We launch", text: "I put it live on your domain, show you how to update it, and stay on WhatsApp for fixes." },
];

function ProjectBand({ project, index }: { project: Project; index: number }) {
  const style = { "--band-bg": project.band.bg, "--band-fg": project.band.fg, "--band-muted": project.band.muted } as React.CSSProperties;
  return (
    <article className="band" style={style} id={project.slug} aria-labelledby={`${project.slug}-title`}>
      <div className="wrap band-grid">
        <div className="band-text" data-reveal="left">
          <h3 id={`${project.slug}-title`} className="band-title">{project.name}</h3>
          <p className="band-kind">{project.kind}</p>
          <p className="band-summary">{project.summary}</p>
          <ul className="band-points">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <div className="actions">
            <Link href={`/work/${project.slug}`} className="btn btn-band">Read the case study</Link>
            {project.liveUrl && (
              <a href={project.liveUrl} className="btn btn-band-ghost" target="_blank" rel="noopener noreferrer">
                Visit the site <ExternalIcon />
              </a>
            )}
          </div>
        </div>
        <Link href={`/work/${project.slug}`} className="band-visual" data-reveal="right" aria-label={`${project.name} case study`} tabIndex={-1}>
          <DeviceShot shot={project.cover} sizes="(min-width: 1100px) 720px, 92vw" priority={index === 0} />
          <div className="band-phone">
            <DeviceShot shot={project.coverMobile} sizes="(min-width: 1100px) 200px, 30vw" />
          </div>
        </Link>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-name">
          <p className="hero-role">{site.role}</p>
          <h1 id="hero-name" className="hero-name">
            {site.nameLines.map((line) => <span key={line}>{line}</span>)}
          </h1>
          <div className="hero-foot">
            <p className="hero-intro">{site.intro}</p>
            <div className="actions">
              <a href={whatsappLink} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Message me on WhatsApp
              </a>
              <a href="#work" className="btn btn-ghost">See my work</a>
            </div>
          </div>
        </section>

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="wrap work-head">
            <h2 id="work-title" className="section-title" data-reveal>Selected work</h2>
            <p className="work-note" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
              Concept builds for invented Lagos businesses, made to show what I&apos;d build for yours. The brands are made up; the websites are real and every feature works.
            </p>
            <ol className="work-index" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
              {projects.map((p) => (
                <li key={p.slug}><a href={`#${p.slug}`}>{p.name}</a></li>
              ))}
            </ol>
          </div>
          {projects.map((p, i) => <ProjectBand key={p.slug} project={p} index={i} />)}
        </section>

        <section className="wrap split" aria-labelledby="services-title">
          <h2 id="services-title" className="section-title" data-reveal>What I build</h2>
          <dl className="services">
            {services.map((s, i) => (
              <div key={s.title} className="service" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap split" aria-labelledby="process-title">
          <h2 id="process-title" className="section-title" data-reveal>How a project runs</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step" data-reveal style={{ "--d": `${i * 110}ms` } as React.CSSProperties}>
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="step-title">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="wrap split" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title" data-reveal>About me</h2>
          <div className="about" data-reveal>
            {site.about.map((p) => <p key={p}>{p}</p>)}
            <dl className="about-facts">
              <div><dt>Based in</dt><dd>{site.location}</dd></div>
              <div><dt>Works over</dt><dd>WhatsApp, calls and email</dd></div>
              <div><dt>Builds with</dt><dd>Next.js, React, Supabase, Paystack</dd></div>
            </dl>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <h2 id="contact-title" className="contact-title" data-reveal>Tell me about your business.</h2>
            <p className="contact-lead" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>WhatsApp is the quickest way to reach me. Say what you do and what you&apos;d like the website to do, and I&apos;ll come back with ideas and a quote.</p>
            <ul className="contact-list" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
              <li>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="contact-row">
                  <WhatsAppIcon size={26} />
                  <span className="contact-how">WhatsApp</span>
                  <span className="contact-value">{site.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={phoneLink} className="contact-row">
                  <PhoneIcon size={26} />
                  <span className="contact-how">Call</span>
                  <span className="contact-value">{site.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={emailLink} className="contact-row">
                  <MailIcon size={26} />
                  <span className="contact-how">Email</span>
                  <span className="contact-value">{site.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
