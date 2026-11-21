import type { ReactNode } from "react";
import { COLOR, PAGES, type PageKey } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { BracketMark } from "./BracketMark";
import { FloatingDoodles, HandArrow } from "./Doodles";

/** The "creative top" every page shares: a live terminal prompt + page title + ticker. */
export function TerminalBar({ page, cmd }: { page: PageKey; cmd?: string | undefined }) {
  const def = PAGES[page];
  const command = cmd ?? def.cmd;
  const Icon = def.icon;
  return (
    <div className="flex items-center gap-3 overflow-hidden rounded-full border-2 border-ink bg-card py-1.5 pl-2 pr-4 font-mono text-xs shadow-[var(--shadow-hard-sm)] md:text-sm">
      <span
        className={cn(
          "grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink",
          COLOR[def.color].fill,
        )}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
      </span>
      <BracketMark className="hidden h-4 shrink-0 sm:block" title="" />
      <span className="hidden shrink-0 text-muted-foreground sm:inline">{def.dir}</span>
      <span className={cn("shrink-0 font-bold", COLOR[def.color].ink)}>$</span>
      <span className="min-w-0 truncate">
        <span className="typewriter" style={{ ["--steps" as string]: command.length }}>
          {command}
        </span>
        <span className="animate-blink font-bold">▍</span>
      </span>
    </div>
  );
}

export function Ticker({ words, page }: { words: string[]; page: PageKey }) {
  const row = [...words, ...words];
  return (
    <div
      className={cn(
        "relative overflow-hidden border-y-2 border-ink py-2.5",
        COLOR[PAGES[page].color].fill,
      )}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-lg font-extrabold uppercase tracking-tight">
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-8">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-8">
                {w}
                <span className="text-base">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageHero({
  page,
  eyebrow,
  title,
  lead,
  note,
  cmd,
  ticker,
  aside,
  children,
}: {
  page: PageKey;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  note?: string;
  cmd?: string;
  ticker: string[];
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative">
      <FloatingDoodles />
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-6 md:pb-16 md:pt-8">
        <TerminalBar page={page} cmd={cmd} />
        <div className={cn("mt-10 grid items-end gap-10", aside && "lg:grid-cols-[1.25fr_1fr]")}>
          <div>
            {eyebrow && (
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-page-ink">
                <span className="h-0.5 w-8 bg-page" /> {eyebrow}
              </p>
            )}
            <h1 className="font-display text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              {title}
            </h1>
            {lead && (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
            )}
            {note && (
              <p className="hand mt-4 flex items-center gap-1 text-2xl text-page-ink">
                <HandArrow className="h-8 w-12 -rotate-12" /> {note}
              </p>
            )}
            {children}
          </div>
          {aside}
        </div>
      </div>
      <Ticker words={ticker} page={page} />
    </section>
  );
}
