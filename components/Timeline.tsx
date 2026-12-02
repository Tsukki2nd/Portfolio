"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ExperienceItem } from "@/content/site";

// Vertical journey. The green line fills as you scroll and each dot lights up when you reach it.
export default function Timeline({ items }: { items: ExperienceItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / r.height));
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      el.querySelectorAll<HTMLElement>(".tl-item").forEach((it) => {
        it.classList.toggle("on", it.getBoundingClientRect().top < vh * 0.7);
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="tl" ref={root}>
      <div className="tl-line" aria-hidden="true">
        <span ref={fill} className="tl-fill" />
      </div>
      {items.map((it, i) => (
        <div key={i} className="tl-item" data-reveal style={{ "--d": 0 } as React.CSSProperties}>
          <span className="tl-dot" aria-hidden="true" />
          <Link href="/experience" className="tl-card">
            <div className="tl-top">
              <span className="tl-dates">{it.dates}</span>
              <span className="tl-type">{it.type}</span>
            </div>
            <div className="tl-co">{it.company}</div>
            <div className="tl-role">{it.role}</div>
            <p className="tl-sum">{it.summary}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}
