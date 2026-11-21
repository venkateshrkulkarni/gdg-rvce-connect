import { useCallback, useEffect, useState } from "react";

const KEY = "gdg-rvce-intro";

/**
 * Opening story: two code brackets are sketched in pencil, coloured in with
 * crayon, then "digitised" while they rush (faster and faster) towards each
 * other. They lock together around four Google-coloured dots, then the chapter
 * name and tagline appear. Plays once per browser session, skippable, and is
 * hidden entirely for people who prefer reduced motion.
 */
export function IntroSplash() {
  const [show, setShow] = useState(true);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: intro simply replays next time */
    }
    document.documentElement.dataset["intro"] = "seen";
    document.body.style.overflow = "";
    setShow(false);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.documentElement.dataset["intro"] === "seen" || reduced) {
      finish();
      return;
    }
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(finish, 6300);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  if (!show) return null;

  const left = {
    top: "M -40 -95 L -130 0",
    bottom: "M -130 0 L -40 95",
    full: "M -40 -95 L -130 0 L -40 95",
  };
  const right = {
    top: "M 40 -95 L 130 0",
    bottom: "M 130 0 L 40 95",
    full: "M 40 -95 L 130 0 L 40 95",
  };

  return (
    <div
      className="intro-splash"
      role="dialog"
      aria-label="GDG RVCE intro animation"
      aria-modal="true"
    >
      <div className="intro-digital-grid" />
      <div className="intro-scan" />

      <div
        className="absolute left-5 top-5 font-mono text-xs md:left-8 md:top-8 md:text-sm"
        aria-hidden="true"
      >
        <span
          className="intro-stage-label"
          style={{ animation: "fade-out .2s ease 1.2s forwards" }}
        >
          <span className="hand text-xl md:text-2xl">sketch.v0 — pencil on paper</span>
        </span>
        <span
          className="absolute left-0 top-0 whitespace-nowrap opacity-0"
          style={{ animation: "fade-in .2s ease 1.25s forwards, fade-out .2s ease 2.2s forwards" }}
        >
          <span className="hand text-xl md:text-2xl">colour.v1 — adding Google's four</span>
        </span>
        <span
          className="absolute left-0 top-0 whitespace-nowrap opacity-0"
          style={{ animation: "fade-in .2s steps(2) 2.25s forwards" }}
        >
          digital.v2 › compiling<span className="animate-blink">_</span>
        </span>
      </div>

      <div className="flex flex-col items-center">
        <svg viewBox="-520 -150 1040 300" className="intro-stage" aria-hidden="true">
          <defs>
            <filter id="intro-pencil" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                seed="4"
                result="n"
              />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
            </filter>
            <filter id="intro-crayon" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.45"
                numOctaves="3"
                seed="9"
                result="n"
              />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
            </filter>
          </defs>

          <circle
            className="intro-ring"
            cx="0"
            cy="0"
            r="140"
            fill="none"
            stroke="var(--intro-ink)"
            strokeWidth="3"
          />

          <g className="intro-meet">
            {[
              { g: "intro-left", p: left },
              { g: "intro-right", p: right },
            ].map(({ g, p }, side) => (
              <g key={g} className={g}>
                <g
                  className="intro-pencil"
                  filter="url(#intro-pencil)"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={p.full} stroke="var(--intro-graphite)" strokeWidth="9" />
                  <path
                    className="second"
                    d={p.full}
                    transform="translate(4 3)"
                    stroke="var(--intro-graphite-light)"
                    strokeWidth="4"
                  />
                </g>
                <g
                  className="intro-crayon"
                  filter="url(#intro-crayon)"
                  fill="none"
                  strokeLinecap="round"
                  strokeWidth="26"
                >
                  <path d={p.top} stroke={side === 0 ? "var(--g-blue)" : "var(--g-yellow)"} />
                  <path d={p.bottom} stroke={side === 0 ? "var(--g-red)" : "var(--g-green)"} />
                </g>
                <g className="intro-digital" fill="none" strokeLinecap="round" strokeWidth="26">
                  <path d={p.top} stroke={side === 0 ? "var(--g-blue)" : "var(--g-yellow)"} />
                  <path d={p.bottom} stroke={side === 0 ? "var(--g-red)" : "var(--g-green)"} />
                </g>
              </g>
            ))}
            {[
              { x: -54, c: "var(--g-blue)", d: "3.6s" },
              { x: -18, c: "var(--g-red)", d: "3.7s" },
              { x: 18, c: "var(--g-yellow)", d: "3.8s" },
              { x: 54, c: "var(--g-green)", d: "3.9s" },
            ].map((dot) => (
              <circle
                key={dot.x}
                className="intro-dot"
                cx={dot.x}
                cy="0"
                r="12"
                fill={dot.c}
                style={{ animationDelay: dot.d }}
              />
            ))}
          </g>
        </svg>

        <div className="intro-words -mt-6 flex flex-col items-center text-center md:-mt-10">
          <span
            className="font-display text-6xl font-extrabold tracking-tight md:text-8xl"
            style={{ animationDelay: "3.95s" }}
          >
            GDG
          </span>
          <span
            className="mt-1 rounded-full border-2 border-current px-4 py-0.5 font-mono text-sm font-semibold tracking-[0.5em] md:text-base"
            style={{ animationDelay: "4.3s" }}
          >
            RVCE
          </span>
          <span
            className="hand mt-4 max-w-[90vw] text-2xl md:text-3xl"
            style={{ animationDelay: "4.7s" }}
          >
            Powered by Google, and driven by innovation
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={finish}
        className="intro-skip absolute bottom-6 right-6 rounded-full border-2 border-current px-4 py-1.5 font-mono text-xs font-semibold transition-transform hover:-translate-y-0.5"
      >
        skip intro ›
      </button>
    </div>
  );
}
