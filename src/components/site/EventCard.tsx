import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Globe, MapPin } from "lucide-react";
import { COLOR } from "@/lib/brand";
import { dateParts, TRACK_COLOR, type GdgEvent } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/**
 * Ticket-shaped card. Past events start as a pencil "sketch" (dashed, muted)
 * and ink in on hover, echoing the sketch -> digital story of the intro.
 */
export function EventCard({
  event,
  past = false,
  className,
}: {
  event: GdgEvent;
  past?: boolean;
  className?: string | undefined;
}) {
  const d = dateParts(event.date);
  const color = TRACK_COLOR[event.track];
  const c = COLOR[color];
  const ModeIcon = event.mode === "Online" ? Globe : MapPin;

  return (
    <Link
      to="/events/$slug"
      params={{ slug: event.slug }}
      className={cn(
        "group relative flex overflow-hidden rounded-2xl border-2 transition-all duration-300",
        past
          ? "border-dashed border-ink/50 bg-card/60 hover:border-solid hover:border-ink hover:bg-card hover:shadow-[var(--shadow-hard)]"
          : "border-ink bg-card shadow-[var(--shadow-hard)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[var(--shadow-hard-lg)]",
        className,
      )}
    >
      {/* Stub */}
      <div
        className={cn(
          "relative flex w-[5.5rem] shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-ink/60 px-2 py-4 text-center transition-colors duration-300",
          past
            ? "bg-muted text-muted-foreground group-hover:text-on-color " + hoverBg(color)
            : c.fill,
        )}
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest">
          {d.weekday}
        </span>
        <span className="font-display text-4xl font-extrabold leading-none">{d.day}</span>
        <span className="font-mono text-xs font-bold uppercase tracking-widest">
          {d.month} ’{d.year.slice(2)}
        </span>
        {/* perforation notches */}
        <span
          className="absolute -right-[11px] -top-[11px] h-5 w-5 rounded-full border-2 border-ink bg-background"
          aria-hidden="true"
        />
        <span
          className="absolute -bottom-[11px] -right-[11px] h-5 w-5 rounded-full border-2 border-ink bg-background"
          aria-hidden="true"
        />
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={cn(
              "rounded-full border-2 border-ink px-2 py-0.5 font-mono text-[11px] font-bold text-foreground",
              c.soft,
            )}
          >
            {event.track}
          </span>
          <span className="rounded-full border-2 border-ink/30 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
            {event.mode}
          </span>
          {past && <span className="hand ml-auto text-lg text-muted-foreground">recap ✎</span>}
        </div>
        <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight">
          {event.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{event.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {event.time.split(" – ")[0]}
          </span>
          <span className="inline-flex min-w-0 items-center gap-1">
            <ModeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{" "}
            <span className="truncate">{event.venue}</span>
          </span>
          <ArrowRight
            className="ml-auto h-4 w-4 text-foreground transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

function hoverBg(color: "blue" | "red" | "yellow" | "green") {
  return {
    blue: "group-hover:bg-g-blue",
    red: "group-hover:bg-g-red",
    yellow: "group-hover:bg-g-yellow",
    green: "group-hover:bg-g-green",
  }[color];
}
