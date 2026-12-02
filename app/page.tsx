import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import CopyEmail from "@/components/CopyEmail";
import NetworkBackground from "@/components/NetworkBackground";
import Badge from "@/components/Badge";
import { site, projects, experience, about } from "@/content/site";

export default function Home() {
  return (
    <>
      <div id="top" />

      {/* HERO */}
      <div className="hero-bleed">
        <NetworkBackground />
        <div className="hero-fade" aria-hidden="true" />
        <section className="container hero">
          <div className="hero-text">
            {site.available && (
              <div className="status">
                <span className="status-dot" />
                {site.availableText}
              </div>
            )}
            <h1 className="display">
              {site.headlineStart} <span className="accent">{site.headlineHighlight}</span>
            </h1>
            <p className="lead">{site.intro}</p>
            <div className="row">
              <Link href="/projects" className="btn btn-accent btn-lg">
                View projects →
              </Link>
              <Link href="/#contact" className="btn btn-outline btn-lg">
                Get in touch
              </Link>
            </div>
            <div className="row stack">
              <span className="eyebrow muted">Stack</span>
              {site.stack.map((s, i) => (
                <span key={i} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div id="badge-slot" className="badge-slot" />
        </section>
        <Badge name={site.name} title={site.title} city={site.city} email={site.email} photo={about.photo} available={site.available} />
      </div>

      {/* PROJECTS TEASER */}
      <section id="work" className="container section">
        <div className="section-head row-between">
          <div>
            <span className="eyebrow">01 / Projects</span>
            <h2 className="h2">Projects I&apos;m proud of</h2>
          </div>
          <Link href="/projects" className="btn btn-outline">
            See all projects →
          </Link>
        </div>
        <div className="teasers">
          {projects.slice(0, 3).map((p, i) => (
            <Link key={i} href="/projects" className="card">
              <div className="card-media">
                <ImageSlot src={p.image} alt={p.title} label="Cover image" />
              </div>
              <div className="card-body">
                <span className="muted-sm accent">{p.category} · {p.year}</span>
                <div className="card-title">{p.title}</div>
                <div className="muted-sm">{p.outcome}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* EXPERIENCE TEASER */}
      <section className="container section">
        <div className="section-head row-between">
          <div>
            <span className="eyebrow">02 / Experience</span>
            <h2 className="h2">Where I&apos;ve worked</h2>
          </div>
          <Link href="/experience" className="btn btn-outline">
            Open the Experience tab →
          </Link>
        </div>
        <div className="teasers">
          {experience.slice(0, 3).map((e, i) => (
            <Link key={i} href="/experience" className="card">
              <div className="card-media short">
                <ImageSlot src={e.images[0]?.src} alt={e.company} label="Workplace or project photo" />
              </div>
              <div className="card-body">
                <span className={i === 0 ? "muted-sm accent" : "muted-sm"}>{e.dates}</span>
                <div className="card-title">{e.company}</div>
                <div className="muted-sm">{e.role}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container section about">
        <div className="about-photo">
          <ImageSlot src={about.photo} alt={`Portrait of ${site.name}`} label="Your photo" />
        </div>
        <div className="about-text">
          <span className="eyebrow">03 / About</span>
          <h2 className="h2">A little about me</h2>
          <p className="lead-sm">{about.bio}</p>
          <div className="tags">
            {about.skills.map((s, i) => (
              <span key={i} className="tag tag-solid">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container section contact">
        <span className="eyebrow">04 / Contact</span>
        <h2 className="display display-md">
          Let&apos;s work <span className="accent">together.</span>
        </h2>
        <CopyEmail email={site.email} />
        <div className="row">
          {site.socials.map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm muted">
              {s.label}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
