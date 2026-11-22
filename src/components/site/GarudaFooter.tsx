import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { COLOR, NAV, PAGES, type PageKey } from "@/lib/brand";
import { CHAPTER, COMMUNITY_LINKS } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { GdgLogo } from "./GdgLogo";

const POSES: Record<PageKey, { src: string; alt: string }> = {
  home: {
    src: "/mascot/garuda-home.webp",
    alt: "Garuda, the RVCE mascot, stepping forward and holding out a GDG bracket badge as an invitation",
  },
  events: {
    src: "/mascot/garuda-events.webp",
    alt: "Garuda, the RVCE mascot, excitedly holding up an event ticket",
  },
  team: {
    src: "/mascot/garuda-team.webp",
    alt: "Garuda, the RVCE mascot, waving hello and giving a thumbs up",
  },
  detail: {
    src: "/mascot/garuda-detail.webp",
    alt: "Garuda, the RVCE mascot, presenting code on a laptop",
  },
};

/** Every page ends with Garuda in a pose that matches the page, plus a speech bubble. */
export function GarudaFooter({
  pose,
  says,
  cta,
}: {
  pose: PageKey;
  says: ReactNode;
  cta?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setSeen(true), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const color = PAGES[pose].color;
  const img = POSES[pose];

  return (
    <footer className="relative mt-48 border-t-2 border-ink bg-card pb-28 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-[minmax(0,380px)_1fr]">
        {/* Garuda + speech bubble */}
        <div
          ref={ref}
          className="relative -mt-52 flex flex-col-reverse items-center md:-mt-32 md:flex-row md:items-end md:justify-start"
        >
          <img
            src={img.src}
            alt={img.alt}
            width={420}
            height={640}
            loading="lazy"
            className={cn(
              "relative z-10 h-72 w-auto origin-bottom drop-shadow-[6px_6px_0_var(--shadow-color)] transition-all duration-700 ease-out md:h-[26rem]",
              seen ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0",
              seen && pose === "home" && "animate-[garuda-offer_2.8s_ease-in-out_0.8s_infinite]",
              seen && pose !== "home" && "animate-[garuda-bob_3.4s_ease-in-out_0.8s_infinite]",
            )}
          />
          <div
            className={cn(
              "relative z-20 mb-5 w-60 max-w-[85vw] rounded-2xl border-2 border-ink bg-paper p-3 shadow-[var(--shadow-hard)] transition-all delay-500 duration-500 md:absolute md:left-[68%] md:top-0 md:mb-0 md:w-56 md:-translate-y-6",
              seen ? "scale-100 opacity-100" : "scale-75 opacity-0",
            )}
          >
            <p className="hand text-xl leading-tight md:text-2xl">{says}</p>
            <span
              className="absolute -bottom-3 left-1/2 -ml-2.5 h-5 w-5 rotate-45 md:left-6 md:ml-0 border-b-2 border-r-2 border-ink bg-paper"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-8 py-10 sm:grid-cols-3">
          <div className="sm:col-span-3">
            {cta ?? (
              <a
                href={CHAPTER.communityUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "group inline-flex items-center gap-3 rounded-2xl border-2 border-ink px-5 py-3 font-display text-xl font-extrabold shadow-[var(--shadow-hard)] transition-transform hover:-translate-y-1",
                  COLOR[color].fill,
                )}
              >
                Become a member{" "}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
              </a>
            )}
          </div>
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Pages
            </h2>
            <ul className="mt-3 space-y-2">
              {NAV.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.key}>
                    <Link
                      to={p.key === "home" ? "/" : p.key === "events" ? "/events" : "/team"}
                      className="group inline-flex items-center gap-2 font-semibold hover:underline"
                    >
                      <Icon className={cn("h-4 w-4", COLOR[p.color].ink)} aria-hidden="true" />{" "}
                      {p.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Community
            </h2>
            <ul className="mt-3 space-y-2">
              {COMMUNITY_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="font-semibold hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <GdgLogo className="h-9" />
            <p className="mt-3 text-sm text-muted-foreground">
              {CHAPTER.name}, {CHAPTER.city}.
            </p>
            <p className="hand mt-2 text-xl">{CHAPTER.tagline}.</p>
          </div>
        </div>
      </div>
      <div className="border-t-2 border-dashed border-ink/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 GDG on Campus RVCE · Community-run. Not an official Google product.</p>
          <p>
            Garuda mascot © RV College of Engineering · Fonts: Bricolage Grotesque, Caveat,
            JetBrains Mono (Google Fonts, OFL) · Icons: Lucide (ISC) · Sample content only
          </p>
        </div>
      </div>
    </footer>
  );
}
