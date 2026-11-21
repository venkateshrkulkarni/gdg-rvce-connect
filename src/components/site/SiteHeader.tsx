import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { COLOR, NAV } from "@/lib/brand";
import { CHAPTER } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { BracketMark } from "./BracketMark";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-md bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
          <Link
            to="/"
            className="group flex items-center gap-2.5"
            aria-label={`${CHAPTER.short} home`}
          >
            <BracketMark className="h-7 transition-transform group-hover:scale-105" />
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-extrabold tracking-tight">
                GDG on Campus
              </span>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
                RV College of Engg.
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-1.5 md:flex">
            {NAV.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.key}
                  to={p.key === "home" ? "/" : p.key === "events" ? "/events" : "/team"}
                  activeOptions={{ exact: p.key === "home" }}
                  className="group flex items-center gap-2 rounded-full border-2 border-transparent py-1 pl-1 pr-4 text-sm font-semibold transition-all hover:border-ink data-[status=active]:border-ink data-[status=active]:bg-card data-[status=active]:shadow-[var(--shadow-hard-sm)]"
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-full border-2 border-ink transition-transform group-hover:-rotate-12",
                      COLOR[p.color].fill,
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  {p.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-2">
            <a
              href={CHAPTER.communityUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 rounded-full border-2 border-ink bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-[var(--shadow-hard-sm)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Join us <ArrowUpRight className="h-4 w-4" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Mobile: thumb-friendly bottom tab bar with page icons + names */}
      <nav
        aria-label="Main"
        className="fixed inset-x-3 bottom-3 z-50 flex justify-around rounded-2xl border-2 border-ink bg-card/95 p-1.5 shadow-[var(--shadow-hard)] backdrop-blur md:hidden"
      >
        {NAV.map((p) => {
          const Icon = p.icon;
          return (
            <Link
              key={p.key}
              to={p.key === "home" ? "/" : p.key === "events" ? "/events" : "/team"}
              activeOptions={{ exact: p.key === "home" }}
              className="group flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold text-muted-foreground data-[status=active]:text-foreground"
            >
              <span
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border-2 border-transparent transition-all group-data-[status=active]:border-ink",
                  COLOR[p.color].activeFill,
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.4} />
              </span>
              {p.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
