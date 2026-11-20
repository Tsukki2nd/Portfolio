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
          [One or two sentences summarizing your career so far and the kind of work you want more of.]
        </p>
      </section>

      <ExperienceView items={experience} />

      <section className="container cta">
        <h2 className="h2">Want the full story? Let&apos;s talk.</h2>
        <div className="row">
          <a href={site.resumeUrl} className="btn btn-accent btn-lg">
            Download résumé
          </a>
          <Link href="/#contact" className="btn btn-outline btn-lg">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
