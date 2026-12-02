import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import CopyEmail from "@/components/CopyEmail";
import Badge from "@/components/Badge";
import Marquee from "@/components/Marquee";
import Counter from "@/components/Counter";
import Tilt from "@/components/Tilt";
import Timeline from "@/components/Timeline";
import { site, projects, experience, about, stats } from "@/content/site";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <div id="top" />

      {/* HERO */}
      <div className="hero-bleed">
        <div className="hero-fade" aria-hidden="true" />
        <section className="container hero">
          <div data-parallax="-0.07">
            <div className="hero-text">
              {site.available && (
                <div className="status" data-reveal style={d(0)}>
                  <span className="status-dot" />
                  {site.availableText}
                </div>
              )}
              <h1 className="display" data-reveal style={d(1)}>
                {site.headlineStart} <span className="accent shimmer">{site.headlineHighlight}</span>
              </h1>
              <p className="lead" data-reveal style={d(2)}>
                {site.intro}
              </p>
              <div className="row" data-reveal style={d(3)}>
                <Link href="/projects" className="btn btn-accent btn-lg">
                  View projects →
                </Link>
                <Link href="/#contact" className="btn btn-outline btn-lg">
                  Get in touch
                </Link>
              </div>
              <div className="row stack" data-reveal style={d(4)}>
                <span className="eyebrow muted">Stack</span>
                {site.stack.map((s, i) => (
                  <span key={i} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div id="badge-slot" className="badge-slot" />
        </section>
        <Badge name={site.name} title={site.title} city={site.city} email={site.email} photo={about.photo} available={site.available} />
      </div>

      <Marquee items={Array.from(new Set([...site.stack, ...about.skills]))} />

      {/* NUMBERS */}
      <section className="container stats-sec">
        <div className="stats">
          {stats.map((s, i) => (
            <div key={i} className="stat" data-reveal="zoom" style={d(i)}>
              <div className="stat-num">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS TEASER */}
      <section id="work" className="container section">
        <div className="section-head row-between" data-reveal>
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
            <div key={i} data-reveal style={d(i)}>
              <Tilt>
                <Link href="/projects" className="card">
                  <div className="card-media">
                    <ImageSlot src={p.image} alt={p.title} label="Cover image" />
                  </div>
                  <div className="card-body">
                    <span className="muted-sm accent">
                      {p.category} · {p.year}
                    </span>
                    <div className="card-title">{p.title}</div>
                    <div className="muted-sm">{p.outcome}</div>
                  </div>
                </Link>
              </Tilt>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY */}
      <section className="container section">
        <div className="section-head row-between" data-reveal>
          <div>
            <span className="eyebrow">02 / Experience</span>
            <h2 className="h2">The journey so far</h2>
          </div>
          <Link href="/experience" className="btn btn-outline">
            Open the Experience tab →
          </Link>
        </div>
        <Timeline items={experience} />
      </section>

      {/* ABOUT */}
      <section id="about" className="container section about">
        <div className="about-photo" data-reveal="left">
          <ImageSlot src={about.photo} alt={`Portrait of ${site.name}`} label="Your photo" />
        </div>
        <div className="about-text">
          <span className="eyebrow" data-reveal>03 / About</span>
          <h2 className="h2" data-reveal style={d(1)}>
            A little about me
          </h2>
          <p className="lead-sm" data-reveal style={d(2)}>
            {about.bio}
          </p>
          <div className="tags">
            {about.skills.map((s, i) => (
              <span key={i} className="tag tag-solid" data-reveal="zoom" style={d(i % 8)}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container section">
        <div className="contact-card" data-reveal="zoom">
          <span className="eyebrow">04 / Contact</span>
          <h2 className="display display-md">
            Let&apos;s work <span className="accent shimmer">together.</span>
          </h2>
          <CopyEmail email={site.email} />
          <div className="row">
            {site.socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm muted">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
