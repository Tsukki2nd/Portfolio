"use client";

import { useState } from "react";
import ImageSlot from "./ImageSlot";
import type { ExperienceItem } from "@/content/site";

export default function ExperienceView({ items }: { items: ExperienceItem[] }) {
  const [view, setView] = useState<"timeline" | "gallery">("timeline");
  const [sel, setSel] = useState(0);
  const cur = items[sel];

  const gallery = items.flatMap((it) =>
    it.images.map((img) => ({ ...img, company: it.company }))
  );

  return (
    <>
      <div className="container">
        <div role="group" aria-label="Choose a view" className="toggle">
          <button type="button" aria-pressed={view === "timeline"} onClick={() => setView("timeline")} className={view === "timeline" ? "on" : ""}>
            Timeline
          </button>
          <button type="button" aria-pressed={view === "gallery"} onClick={() => setView("gallery")} className={view === "gallery" ? "on" : ""}>
            Gallery
          </button>
        </div>
      </div>

      {view === "timeline" && cur && (
        <section className="container exp-layout">
          <div className="exp-list">
            {items.map((it, i) => (
              <button key={i} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className={i === sel ? "exp-row on" : "exp-row"}>
                <span className="exp-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="exp-txt">
                  <span className="exp-co">{it.company}</span>
                  <span className="exp-role">{it.role}</span>
                  <span className="exp-dates">{it.dates}</span>
                </span>
              </button>
            ))}
          </div>

          <article className="exp-detail">
            <div className="exp-meta">
              <span className="badge">{cur.type}</span>
              <span className="muted-sm">{cur.dates}</span>
            </div>
            <div>
              <h2 className="exp-title">{cur.company}</h2>
              <div className="exp-sub">{cur.role}</div>
            </div>
            <p className="lead-sm">{cur.summary}</p>
            {cur.bullets.length > 0 && (
              <ul className="bullets">
                {cur.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
            {cur.tags.length > 0 && (
              <div className="tags">
                {cur.tags.map((t, i) => (
                  <span key={i} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            )}
            {cur.images.length > 0 && (
              <div className="shots">
                <figure className="shot-main">
                  <ImageSlot src={cur.images[0].src} alt={cur.images[0].alt ?? cur.images[0].caption ?? cur.company} label={cur.images[0].caption} />
                </figure>
                {cur.images.length > 1 && (
                  <div className="shot-side">
                    {cur.images.slice(1).map((img, i) => (
                      <figure key={i} className="shot-small">
                        <ImageSlot src={img.src} alt={img.alt ?? img.caption ?? cur.company} label={img.caption} />
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            )}
          </article>
        </section>
      )}

      {view === "gallery" && (
        <section className="container gallery">
          {gallery.map((g, i) => (
            <figure key={i} className="gallery-item">
              <ImageSlot src={g.src} alt={g.alt ?? g.caption ?? g.company} label="Add an image" />
              <figcaption>
                <span className="gal-co">{g.company}</span>
                {g.caption && <span className="gal-cap">{g.caption}</span>}
              </figcaption>
            </figure>
          ))}
        </section>
      )}
    </>
  );
}
