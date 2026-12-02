"use client";

import { useState } from "react";
import ImageSlot from "./ImageSlot";
import type { Project } from "@/content/site";

export default function ProjectsView({ items }: { items: Project[] }) {
  const cats = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = items.filter((p) => cat === "All" || p.category === cat);
  const count = (c: string) => (c === "All" ? items.length : items.filter((p) => p.category === c).length);

  return (
    <>
      <section className="container filters">
        <div role="group" aria-label="Filter projects by category" className="filter-group">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)} className="filter-btn">
              {c}
              <span className="filter-count">{count(c)}</span>
            </button>
          ))}
        </div>
        <span role="status" className="filter-status">
          Showing {shown.length} of {items.length} projects
        </span>
      </section>

      <section className="container proj-wrap">
        <div className="proj-grid">
          {shown.map((p, i) => (
            <article key={p.title} className="pcard" data-reveal style={{ "--d": i % 3 } as React.CSSProperties}>
              <div className="pcard-media">
                <ImageSlot src={p.image} alt={p.image ? p.title : ""} label="Add a cover image" />
                <span className="pcard-chip">{p.category}</span>
              </div>
              <div className="pcard-body">
                <span className="pcard-year">{p.year}</span>
                <h2 className="pcard-title">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="stretch">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                  {p.href && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17L17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  )}
                </h2>
                <p className="pcard-desc">{p.outcome}</p>
                {p.tags.length > 0 && (
                  <div className="pcard-tags">
                    {p.tags.map((t: string, i: number) => (
                      <span key={i} className="tag tag-sm">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
