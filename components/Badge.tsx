"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = { name: string; title: string; city: string; email: string; photo?: string; available?: boolean };

const N = 9; // rope segments

// Hanging ID badge. A rope (Verlet physics) hangs from the top of the page, the card hangs from the rope,
// you can grab and throw it, and it spins in 3D (front and back) before settling face-forward.
// Plain React + a small physics loop, no libraries. It stays in place when "reduce motion" is on.
// It needs an element with id="badge-slot" in the hero: that's where the badge hangs at rest.
export default function Badge({ name, title, city, email, photo, available }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    const flip = flipRef.current;
    const slotEl = document.getElementById("badge-slot");
    if (!stage || !card || !flip || !slotEl) return;
    const svg = stage.querySelector("svg") as SVGSVGElement;
    const paths: SVGPathElement[] = Array.from(stage.querySelectorAll<SVGPathElement>("path.rope-d"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type V = { x: number; y: number; px: number; py: number };
    const mk = (x: number, y: number): V => ({ x, y, px: x, py: y });
    let W = 0;
    let H = 0;
    let L = 20;
    let stick = 480;
    let sc = 1;
    let pts: V[] = [];
    let Q: V = mk(0, 0);
    let spin = 0;
    let spinV = 0;
    let drag: { t: number } | null = null;
    const pointer = { x: 0, y: 0 };
    let raf = 0;
    let visible = true;
    let flipped = false;
    const start = { x: 0, y: 0, t: 0 };

    let lastKey = "";
    const layout = (force = false) => {
      const s = stage.getBoundingClientRect();
      const r = slotEl.getBoundingClientRect();
      const key = [s.width, s.height, r.left - s.left, r.top - s.top].map((n) => Math.round(n / 3)).join(",");
      if (!force && key === lastKey && pts.length) return;
      lastKey = key;
      W = s.width;
      H = s.height;
      const ax = r.left - s.left + r.width / 2;
      const restY = r.top - s.top + 36;
      L = Math.max(10, restY / N);
      sc = W < 640 ? 0.72 : 1; // smaller card on phones
      stick = (flip.offsetHeight + 12) * sc;
      pts = Array.from({ length: N + 1 }, (_, i) => mk(ax, i * L));
      Q = mk(ax + (reduce ? 0 : 70 * sc), restY + stick); // starts off to one side, so it swings in
      spin = 0;
      spinV = 0;
      flipped = false;
      svg.setAttribute("width", String(W));
      svg.setAttribute("height", String(H));
      render();
      wake();
    };

    const render = () => {
      const P = pts[N];
      if (!Number.isFinite(P.x) || !Number.isFinite(P.y) || !Number.isFinite(Q.x) || !Number.isFinite(Q.y)) {
        layout(true);
        return;
      }
      const rot = -Math.atan2(Q.x - P.x, Q.y - P.y);
      card.style.transform = `translate3d(${P.x}px,${P.y}px,0) rotate(${rot}rad) scale(${sc})`;
      flip.style.transform = `rotateY(${spin}rad)`;
      card.style.setProperty("--sx", `${(50 - rot * 170).toFixed(1)}%`);
      let d = `M${pts[0].x},${pts[0].y}`;
      for (let i = 1; i < N; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q${pts[i].x},${pts[i].y} ${mx},${my}`;
      }
      d += ` L${pts[N].x},${pts[N].y}`;
      for (const p of paths) p.setAttribute("d", d);
    };

    const dist = (a: V, b: V, len: number, wa: number, wb: number) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.0001;
      const diff = (d - len) / d;
      a.x += dx * diff * wa;
      a.y += dy * diff * wa;
      b.x -= dx * diff * wb;
      b.y -= dy * diff * wb;
    };

    const step = () => {
      const moving = pts.slice(1).concat(Q);
      let energy = 0;
      for (const p of moving) {
        const vx = (p.x - p.px) * 0.975;
        const vy = (p.y - p.py) * 0.975;
        energy += Math.abs(vx) + Math.abs(vy);
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + 0.7;
      }
      const P = pts[N];
      if (drag) {
        const gx = P.x + (Q.x - P.x) * drag.t;
        const gy = P.y + (Q.y - P.y) * drag.t;
        const dx = (pointer.x - gx) * 0.22;
        const dy = (pointer.y - gy) * 0.22;
        P.x += dx * (1 - drag.t);
        P.y += dy * (1 - drag.t);
        Q.x += dx * drag.t;
        Q.y += dy * drag.t;
      }
      for (let k = 0; k < 14; k++) {
        for (let i = 1; i <= N; i++) dist(pts[i - 1], pts[i], L, i === 1 ? 0 : 0.5, i === 1 ? 1 : 0.5);
        dist(pts[N], Q, stick, 0.5, 0.5);
      }
      for (const p of moving) {
        p.x = Math.max(4, Math.min(W - 4, p.x));
        p.y = Math.max(-40, Math.min(H - 4, p.y));
      }
      // the card only turns when it is clicked: it eases to the front (0) or the back (180 degrees)
      const target = flipped ? Math.PI : 0;
      spinV += (target - spin) * 0.03;
      spinV *= 0.9;
      spinV = Math.max(-0.12, Math.min(0.12, spinV));
      spin += spinV;
      energy += Math.abs(spinV) * 20 + Math.abs(target - spin);
      render();
      return energy;
    };

    const loop = () => {
      raf = 0;
      if (!visible) return;
      step();
      raf = requestAnimationFrame(loop);
    };
    function wake() {
      if (reduce || raf || !visible) return;
      raf = requestAnimationFrame(loop);
    }

    const local = (e: PointerEvent) => {
      const s = stage.getBoundingClientRect();
      pointer.x = e.clientX - s.left;
      pointer.y = e.clientY - s.top;
    };
    const down = (e: PointerEvent) => {
      start.x = e.clientX;
      start.y = e.clientY;
      start.t = performance.now();
      if (reduce) return;
      local(e);
      const P = pts[N];
      const vx = Q.x - P.x;
      const vy = Q.y - P.y;
      const t = ((pointer.x - P.x) * vx + (pointer.y - P.y) * vy) / (vx * vx + vy * vy || 1);
      drag = { t: Math.max(0.15, Math.min(0.95, t)) };
      card.setPointerCapture(e.pointerId);
      card.classList.add("dragging");
      wake();
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      if (e.buttons === 0 && e.pointerType === "mouse") {
        up(e);
        return;
      }
      local(e);
    };
    const up = (e: PointerEvent) => {
      if (!reduce && !drag) return; // already released
      if (reduce && e.type !== "pointerup") return;
      const isClick = e.type === "pointerup" && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 6 && performance.now() - start.t < 500;
      drag = null;
      card.classList.remove("dragging");
      if (isClick) {
        flipped = !flipped;
        if (reduce) {
          spin = flipped ? Math.PI : 0;
          render();
        }
      }
      wake();
    };

    card.addEventListener("pointerdown", down);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerup", up);
    card.addEventListener("pointercancel", up);
    card.addEventListener("lostpointercapture", up);
    const release = () => {
      if (drag) {
        drag = null;
        card.classList.remove("dragging");
      }
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", release);
    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);
    ro.observe(slotEl);
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting;
      if (visible) wake();
    });
    io.observe(stage);
    layout();

    return () => {
      cancelAnimationFrame(raf);
      card.removeEventListener("pointerdown", down);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerup", up);
      card.removeEventListener("pointercancel", up);
      card.removeEventListener("lostpointercapture", up);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", release);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const ribbonText = `${name.toUpperCase()}  ·  ${title.split("/")[0].trim().toUpperCase()}  ·  `.repeat(6);

  return (
    <div className="badge-stage" ref={stageRef} aria-hidden="true">
      <svg className="rope" width="10" height="10">
        <path className="rope-d" fill="none" stroke="rgba(190,255,215,0.35)" strokeWidth="34" />
        <path className="rope-d" fill="none" stroke="rgba(8,32,18,0.82)" strokeWidth="30" />
        <path id="rope-text-path" className="rope-d" fill="none" stroke="none" />
        <text className="rope-text" dominantBaseline="central">
          <textPath href="#rope-text-path" startOffset="14">
            {ribbonText}
          </textPath>
        </text>
      </svg>

      <div className="badge-card" ref={cardRef}>
        <div className="clip" />
        <div className="flip" ref={flipRef}>
          {/* FRONT */}
          <div className="idcard face">
            <div className="idinner">
              <div className="slot-hole" />
              <div className="id-top">
                <span className="id-chip">STAFF</span>
                <span className="id-city">{city.toUpperCase()}</span>
              </div>
              <div className="id-title">{title.split("/")[0].trim()}</div>
              <div className="id-photo">
                {photo && <Image src={photo} alt="" fill sizes="300px" draggable={false} style={{ objectFit: "cover", objectPosition: "50% 16%" }} />}
              </div>
              <div className="id-name">{name.toUpperCase()}</div>
              <div className="id-foot">
                <span className="id-word">Portfolio</span>
                {available && (
                  <span className="id-avail">
                    <i /> AVAILABLE
                  </span>
                )}
              </div>
            </div>
          </div>
          {/* BACK */}
          <div className="idcard face idback">
            <div className="idinner backinner">
              <div className="slot-hole" />
              <div className="back-mid">
                <div className="back-title">{title.split("/")[0].trim()}</div>
                <div className="back-name">{name}</div>
                <div className="back-line" />
                <div className="back-mail">{email}</div>
                <div className="back-city">{city}</div>
              </div>
              <div className="id-foot">
                <span className="id-word">Portfolio</span>
                <span className="id-avail">THANKS FOR VISITING</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
