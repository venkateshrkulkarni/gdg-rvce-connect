import { useEffect, useRef, useState, type ReactNode } from "react";
import { stepBodies, type Body } from "@/lib/glyph-physics";
import { cn } from "@/lib/utils";

/**
 * Fixed page backdrop: a moving four-colour aurora, stars (dark only) and
 * hand-drawn code glyphs that drift, bounce off the screen edges and off
 * each other. Purely decorative: aria-hidden, no pointer events.
 */
export function SkyBackdrop() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-aurora">
        <div className="sky-ribbon" />
        <div className="sky-ribbon" />
        <div className="sky-ribbon" />
        <div className="sky-ribbon" />
      </div>
      <div className="sky-stars" />
      <FloatingGlyphs />
    </div>
  );
}

const GLYPHS: Record<string, ReactNode> = {
  curly: (
    <path d="M15 5 C8 5 12 17 6 20 C12 23 8 35 15 35 M25 5 C32 5 28 17 34 20 C28 23 32 35 25 35" />
  ),
  square: <path d="M15 5 H8 V35 H15 M25 5 H32 V35 H25" />,
  angle: <path d="M15 8 L5 20 L15 32 M25 8 L35 20 L25 32" />,
  paren: <path d="M15 5 C6 13 6 27 15 35 M25 5 C34 13 34 27 25 35" />,
  tag: <path d="M13 10 L4 20 L13 30 M27 10 L36 20 L27 30 M23 6 L17 34" />,
  hash: <path d="M16 6 L13 34 M27 6 L24 34 M7 15 H34 M6 26 H33" />,
  arrow: <path d="M5 15 H21 M5 25 H21 M26 9 L35 20 L26 31" />,
  semi: (
    <>
      <circle cx="20" cy="12" r="2.6" />
      <path d="M21 25 C21.5 30 19.5 33 16 35" />
    </>
  ),
};
const KINDS = Object.keys(GLYPHS);
const INK = ["text-g-blue-ink", "text-g-red-ink", "text-g-yellow-ink", "text-g-green-ink"] as const;


function makeBodies(w: number, h: number) {
  const n = w < 768 ? 5 : 12;
  const bodies: Body<(typeof INK)[number]>[] = [];
  for (let i = 0; i < n; i++) {
    const r = (w < 768 ? 18 : 22) + Math.random() * (w < 768 ? 10 : 16);
    let x = 0;
    let y = 0;
    // find a spot that doesn't overlap an existing glyph
    for (let t = 0; t < 40; t++) {
      x = r + Math.random() * (w - 2 * r);
      y = r + Math.random() * (h - 2 * r);
      if (bodies.every((b) => Math.hypot(b.x - x, b.y - y) > b.r + r + 8)) break;
    }
    const speed = 22 + Math.random() * 26; // px per second: calm, never frantic
    const dir = Math.random() * Math.PI * 2;
    bodies.push({
      kind: KINDS[i % KINDS.length] ?? "curly",
      ink: INK[i % INK.length] ?? "text-g-blue-ink",
      r,
      x,
      y,
      vx: Math.cos(dir) * speed,
      vy: Math.sin(dir) * speed,
      a: Math.random() * 40 - 20,
      va: Math.random() * 16 - 8,
    });
  }
  return bodies;
}

function FloatingGlyphs() {
  const [bodies, setBodies] = useState<ReturnType<typeof makeBodies> | null>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);

  // Positions are random, so glyphs only exist after hydration.
  useEffect(() => setBodies(makeBodies(window.innerWidth, window.innerHeight)), []);

  useEffect(() => {
    if (!bodies) return;
    const paint = () =>
      bodies.forEach((b, i) => {
        const el = els.current[i];
        if (el) el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.a}deg)`;
      });
    paint();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      stepBodies(bodies, dt, window.innerWidth, window.innerHeight);
      paint();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [bodies]);

  if (!bodies) return null;
  return (
    <>
      {bodies.map((b, i) => (
        <div
          key={i}
          ref={(el) => {
            els.current[i] = el;
          }}
          className={cn("sky-glyph", b.ink)}
          style={{ width: b.r * 2, height: b.r * 2 }}
        >
          <svg
            viewBox="0 0 40 40"
            className="h-full w-full"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {GLYPHS[b.kind]}
          </svg>
        </div>
      ))}
    </>
  );
}
