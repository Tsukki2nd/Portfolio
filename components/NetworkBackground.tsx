"use client";

import { useEffect, useRef } from "react";

// Animated network of dots and lines. Drifts on its own, reacts to the mouse.
// Colour follows the site's --accent-ink, so changing the accent in globals.css recolours it.
// Stays still if the visitor has "reduce motion" turned on, and pauses when scrolled out of view.
export default function NetworkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LINK = 150;
    const REACH = 170;
    type P = { x: number; y: number; vx: number; vy: number; r: number; g: number };
    let nodes: P[] = [];
    let W = 0;
    let H = 0;
    let visible = true;
    let raf = 0;
    let rgb = "74,222,128";
    const mouse = { x: -9999, y: -9999, on: false };

    const readColor = () => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue("--accent-ink").trim();
      const m = /^#?([0-9a-f]{6})$/i.exec(hex);
      if (m) {
        const n = parseInt(m[1], 16);
        rgb = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
      }
    };

    const draw = (step: boolean) => {
      const c = ctx;
      const col = (a: number) => `rgba(${rgb},${a})`;
      c.clearRect(0, 0, W, H);
      for (const p of nodes) {
        if (step) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = W + 20;
          else if (p.x > W + 20) p.x = -20;
          if (p.y < -20) p.y = H + 20;
          else if (p.y > H + 20) p.y = -20;
        }
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        const target = mouse.on && d < REACH ? 1 - d / REACH : 0;
        p.g += (target - p.g) * 0.12;
        if (step && target > 0 && d > 1) {
          p.x += (dx / d) * 0.35 * target;
          p.y += (dy / d) * 0.35 * target;
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            const g = Math.max(a.g, b.g);
            c.strokeStyle = col((1 - d / LINK) * (0.3 + 0.5 * g));
            c.lineWidth = 0.8 + g * 0.6;
            c.beginPath();
            c.moveTo(a.x, a.y);
            c.lineTo(b.x, b.y);
            c.stroke();
          }
        }
        if (a.g > 0.02) {
          c.strokeStyle = col(a.g * 0.8);
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(a.x, a.y);
          c.lineTo(mouse.x, mouse.y);
          c.stroke();
        }
      }
      for (const p of nodes) {
        c.fillStyle = col(0.55 + 0.45 * p.g);
        c.beginPath();
        c.arc(p.x, p.y, p.r + p.g * 4.5, 0, Math.PI * 2);
        c.fill();
      }
    };

    const size = () => {
      const b = cv.getBoundingClientRect();
      W = Math.max(1, b.width);
      H = Math.max(1, b.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(28, Math.min(90, Math.round((W * H) / 11000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1.2 + Math.random() * 1.6,
        g: 0,
      }));
      readColor();
      if (reduce) draw(false);
    };

    let frame = 0;
    const loop = () => {
      if (visible) {
        if (frame++ % 30 === 0) readColor();
        draw(true);
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      mouse.x = e.clientX - b.left;
      mouse.y = e.clientY - b.top;
      mouse.on = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= W && mouse.y <= H;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
    });
    io.observe(cv);
    size();
    if (!reduce) loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="net" aria-hidden="true" />;
}
