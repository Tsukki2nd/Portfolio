import type { Metadata } from "next";
import Link from "next/link";
import ExperienceView from "@/components/ExperienceView";
import { site, experience } from "@/content/site";

export const metadata: Metadata = {
  title: `Experience | ${site.name}`,
  description: `Work experience and education of ${site.name}.`,
};

export default function ExperiencePage() {
  return (
    <>
      <div id="top" />
      <section className="container page-head">
        <span className="eyebrow">Experience</span>
        <h1 className="display display-md">
          Where I&apos;ve been, and what I made <span className="accent">there.</span>
        </h1>
        <p className="lead">
          From leading creative and multi-brand digital operations to serving as the sole IT Administrator across two branches, my career has been defined by turning complex operational friction into smooth, reliable systems. Now, I’m looking to do more high-impact software and workflow engineering—building custom tools and web apps through vibe coding and automated pipelines that solve everyday bottlenecks at scale.
        </p>
      </section>

      <ExperienceView items={experience} />

      <section className="container cta">
        <h2 className="h2">Want the full story? Let&apos;s talk.</h2>
        <div className="row">
          <a href={site.resumeUrl} className="btn btn-accent btn-lg">
            Download resume
          </a>
          <Link href="/#contact" className="btn btn-outline btn-lg">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
