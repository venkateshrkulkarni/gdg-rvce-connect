import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Scribble } from "@/components/site/Doodles";
import { EventCard } from "@/components/site/EventCard";
import { GarudaFooter } from "@/components/site/GarudaFooter";
import { PageHero } from "@/components/site/PageHero";
import { COLOR } from "@/lib/brand";
import {
  EVENTS,
  TRACK_COLOR,
  filterEvents,
  sortEvents,
  type EventMode,
  type Track,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events/")({
  head: () => ({
    meta: [
      { title: "Events | GDG on Campus RVCE" },
      {
        name: "description",
        content:
          "Upcoming and past GDG RVCE events: study jams, workshops, contests and research circles. Search and filter by track.",
      },
      { property: "og:title", content: "Events | GDG on Campus RVCE" },
      {
        property: "og:description",
        content: "Find your next GDG RVCE workshop, study jam or contest.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

type When = "Upcoming" | "Past" | "All";
const TRACKS = Array.from(new Set(EVENTS.map((e) => e.track))) as Track[];
const MODES: (EventMode | "All")[] = ["All", "In person", "Online", "Hybrid"];

function EventsPage() {
  const [query, setQuery] = useState("");
  const [when, setWhen] = useState<When>("All");
  const [track, setTrack] = useState<Track | "All">("All");
  const [mode, setMode] = useState<EventMode | "All">("All");

  const { upcoming, past } = useMemo(
    () => sortEvents(filterEvents(EVENTS, { query, track, mode })),
    [query, track, mode],
  );
  const showUp = when !== "Past";
  const showPast = when !== "Upcoming";
  const count = (showUp ? upcoming.length : 0) + (showPast ? past.length : 0);
  const filtersOn = query || track !== "All" || mode !== "All" || when !== "All";

  return (
    <div data-page="events">
      <PageHero
        page="events"
        eyebrow="Workshops · jams · contests"
        ticker={["study jams", "workshops", "contests", "ctf nights", "paper circles", "demo days"]}
        title={
          <>
            Things are{" "}
            <span className="relative inline-block">
              happening
              <Scribble
                className="absolute -bottom-3 left-0 h-5 w-full"
                color="var(--g-red)"
                delay="0.8s"
              />
            </span>
            .
          </>
        }
        lead="Free, beginner-friendly and run by students. Find something on the calendar, or dig through what we've done before."
        note="psst: they're all free"
      />

      {/* Filters */}
      <section
        className="relative z-30 border-b-2 md:sticky md:top-16 border-ink bg-background/95 backdrop-blur"
        aria-label="Filter events"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search events</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: gemini, cloud, contest…"
                className="h-11 w-full rounded-full border-2 border-ink bg-card pl-11 pr-4 font-medium shadow-[var(--shadow-hard-sm)] placeholder:text-muted-foreground focus:outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </label>
            <div className="flex gap-2">
              <div
                role="radiogroup"
                aria-label="When"
                className="flex flex-1 rounded-full border-2 border-ink bg-card p-1 shadow-[var(--shadow-hard-sm)]"
              >
                {(["All", "Upcoming", "Past"] as When[]).map((w) => (
                  <button
                    key={w}
                    type="button"
                    role="radio"
                    aria-checked={when === w}
                    onClick={() => setWhen(w)}
                    className={cn(
                      "flex-1 rounded-full px-4 py-1.5 text-sm font-bold transition-colors",
                      when === w
                        ? "bg-g-red text-on-color"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {w}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm font-bold">
                <span className="sr-only lg:not-sr-only">Format</span>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as EventMode | "All")}
                  className="h-11 rounded-full border-2 border-ink bg-card px-4 font-semibold shadow-[var(--shadow-hard-sm)]"
                  aria-label="Format"
                >
                  {MODES.map((m) => (
                    <option key={m} value={m}>
                      {m === "All" ? "Any format" : m}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <div
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
            role="group"
            aria-label="Track"
          >
            {(["All", ...TRACKS] as (Track | "All")[]).map((t) => {
              const active = track === t;
              const c = t === "All" ? null : COLOR[TRACK_COLOR[t]];
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTrack(t)}
                  className={cn(
                    "shrink-0 rounded-full border-2 px-3.5 py-1 font-mono text-xs font-bold transition-all",
                    active
                      ? cn(
                          "border-ink shadow-[var(--shadow-hard-sm)]",
                          c ? c.fill : "bg-primary text-primary-foreground",
                        )
                      : "border-ink/30 hover:border-ink",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <p className="mt-6 font-mono text-xs text-muted-foreground" aria-live="polite">
          {count} event{count === 1 ? "" : "s"} found
          {filtersOn && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTrack("All");
                setMode("All");
                setWhen("All");
              }}
              className="ml-3 inline-flex items-center gap-1 font-bold text-foreground underline"
            >
              <X className="h-3 w-3" /> clear filters
            </button>
          )}
        </p>

        {showUp && upcoming.length > 0 && (
          <section className="pt-8" aria-labelledby="up">
            <h2
              id="up"
              className="flex items-baseline gap-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl"
            >
              Upcoming{" "}
              <span className="hand text-2xl font-normal text-g-red-ink">save the date ✎</span>
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {upcoming.map((e, i) => (
                <EventCard
                  key={e.slug}
                  event={e}
                  className={i === 0 ? "md:col-span-2 md:[&_h3]:text-3xl" : undefined}
                />
              ))}
            </div>
          </section>
        )}

        {showPast && past.length > 0 && (
          <section className="pt-14" aria-labelledby="past">
            <h2
              id="past"
              className="flex items-baseline gap-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl"
            >
              Past events{" "}
              <span className="hand text-2xl font-normal text-muted-foreground">
                hover to ink them in
              </span>
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {past.map((e) => (
                <EventCard key={e.slug} event={e} past />
              ))}
            </div>
          </section>
        )}

        {count === 0 && (
          <div className="dashed-sketch mt-10 flex flex-col items-center px-6 py-16 text-center">
            <p className="font-mono text-sm text-muted-foreground">
              $ grep "{query || track}" ./events → 0 results
            </p>
            <p className="hand mt-3 text-3xl">Nothing here yet. Try another filter?</p>
          </div>
        )}
      </div>

      <GarudaFooter pose="events" says={<>Grab your spot! The next one's coming up fast.</>} />
    </div>
  );
}
