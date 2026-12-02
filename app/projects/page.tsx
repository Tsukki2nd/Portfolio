import type { Metadata } from "next";
import Link from "next/link";
import ProjectsView from "@/components/ProjectsView";
import { site, projects } from "@/content/site";

export const metadata: Metadata = {
  title: `Projects | ${site.name}`,
  description: `Projects and selected work by ${site.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <div id="top" />
      <section className="container page-head">
        <span className="eyebrow" data-reveal>Projects</span>
        <h1 className="display display-md" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          Things I&apos;ve built, fixed and <span className="accent">automated.</span>
        </h1>
        <p className="lead" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
          A mix of infrastructure, automation, apps and design work. Filter by category, and add your own projects in content/site.ts.
        </p>
      </section>

      <ProjectsView items={projects} />

      <section className="container cta">
        <h2 className="h2">Have something that needs fixing, building or automating?</h2>
        <div className="row">
          <Link href="/#contact" className="btn btn-accent btn-lg">
            Get in touch
          </Link>
          <Link href="/experience" className="btn btn-outline btn-lg">
            See my experience
          </Link>
        </div>
      </section>
    </>
  );
}
