import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  Globe,
  Link2,
  MapPin,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Countdown } from "@/components/site/Countdown";
import { EventCard } from "@/components/site/EventCard";
import { GarudaFooter } from "@/components/site/GarudaFooter";
import { PageHero } from "@/components/site/PageHero";
import { COLOR } from "@/lib/brand";
import { EVENTS, TRACK_COLOR, dateParts, isUpcoming, sortEvents } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const event = EVENTS.find((e) => e.slug === params.slug);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    const e = loaderData?.event;
    const title = e ? `${e.title} | GDG RVCE Events` : "Event not found | GDG RVCE";
    const desc = e?.summary ?? "This event could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(e ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div data-page="detail" className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-mono text-sm text-muted-foreground">$ cat event.md → not found</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold">No such event</h1>
      <Link
        to="/events"
        className="mt-6 inline-flex rounded-full border-2 border-ink bg-primary px-5 py-2 font-bold text-primary-foreground"
      >
        Back to events
      </Link>
    </div>
  ),
  component: EventDetail,
});

function EventDetail() {
  const { event } = Route.useLoaderData();
  const d = dateParts(event.date);
  const upcoming = isUpcoming(event);
  const color = TRACK_COLOR[event.track];
  const c = COLOR[color];
  const more = sortEvents(EVENTS.filter((e) => e.slug !== event.slug)).upcoming.slice(0, 3);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div data-page="detail">
      <PageHero
        page="detail"
        cmd={`cat ./${event.slug}.md`}
        eyebrow={`${event.track} · ${upcoming ? "Upcoming" : "Past event"}`}
        ticker={[
          event.track,
          event.mode,
          `${d.day} ${d.month}`,
          event.host,
          "free entry",
          "bring a friend",
        ]}
        title={event.title}
        lead={event.summary}
      >
        <Link
          to="/events"
          className="mt-6 inline-flex items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" /> All events
        </Link>
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-14 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          <section aria-labelledby="about-event">
            <h2 id="about-event" className="font-display text-3xl font-extrabold tracking-tight">
              What's happening
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {event.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section className="mt-12" aria-labelledby="agenda">
            <h2 id="agenda" className="font-display text-3xl font-extrabold tracking-tight">
              Agenda
            </h2>
            <ol className="relative mt-6 space-y-5 border-l-2 border-dashed border-ink/50 pl-8">
              {event.agenda.map((a, i) => (
                <li key={a.time + a.item} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[42px] top-0.5 grid h-5 w-5 place-items-center rounded-full border-2 border-ink",
                      [COLOR.blue.fill, COLOR.red.fill, COLOR.yellow.fill, COLOR.green.fill][i % 4],
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-sm font-bold">{a.time}</span>
                  <p className="text-lg font-semibold">{a.item}</p>
                </li>
              ))}
            </ol>
          </section>

          {event.bring && (
            <section
              className="mt-12 rounded-2xl border-2 border-ink bg-g-yellow-soft p-6 shadow-[var(--shadow-hard)]"
              aria-labelledby="bring"
            >
              <h2 id="bring" className="hand text-3xl">
                Don't forget to bring…
              </h2>
              <ul className="mt-3 space-y-2">
                {event.bring.map((b) => (
                  <li key={b} className="flex items-center gap-2 font-medium">
                    <Check className="h-4 w-4 text-g-green-ink" aria-hidden="true" /> {b}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {event.recap && (
            <section className="mt-12" aria-labelledby="recap">
              <h2 id="recap" className="font-display text-3xl font-extrabold tracking-tight">
                Recap
              </h2>
              <p className="hand mt-3 text-3xl leading-snug">“{event.recap.headline}”</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {event.recap.takeaways.map((t, i) => (
                  <li
                    key={t}
                    className={cn(
                      "rounded-xl border-2 border-ink p-4 text-sm font-medium shadow-[var(--shadow-hard-sm)]",
                      [
                        "bg-g-blue-soft -rotate-1",
                        "bg-g-red-soft rotate-1",
                        "bg-g-green-soft -rotate-[0.5deg]",
                      ][i % 3],
                    )}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Ticket sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Event details">
          <div className="relative rounded-3xl border-2 border-ink bg-card shadow-[var(--shadow-hard-lg)]">
            <div
              className={cn(
                "flex items-end justify-between rounded-t-[1.35rem] border-b-2 border-dashed border-ink/60 px-6 py-5",
                c.fill,
              )}
            >
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest">{d.weekday}</p>
                <p className="font-display text-6xl font-extrabold leading-none">{d.day}</p>
                <p className="font-mono text-sm font-bold uppercase tracking-widest">
                  {d.month} {d.year}
                </p>
              </div>
              <span className="hand text-2xl">{upcoming ? "admit one ✦" : "wrapped ✓"}</span>
            </div>
            <span
              className="absolute -left-[11px] top-[118px] h-5 w-5 rounded-full border-2 border-ink bg-background"
              aria-hidden="true"
            />
            <span
              className="absolute -right-[11px] top-[118px] h-5 w-5 rounded-full border-2 border-ink bg-background"
              aria-hidden="true"
            />
            <dl className="space-y-4 p-6">
              <Row
                icon={CalendarDays}
                label="Date"
                value={`${d.weekday}, ${d.day} ${d.month} ${d.year}`}
              />
              <Row icon={Clock} label="Time" value={event.time} />
              <Row
                icon={event.mode === "Online" ? Globe : MapPin}
                label={event.mode === "Online" ? "Where" : "Venue"}
                value={event.venue}
              />
              {event.onlineNote && (
                <Row icon={Globe} label="Online details" value={event.onlineNote} />
              )}
              <Row icon={Users} label="Hosted by" value={event.host} />
            </dl>
            <div className="border-t-2 border-dashed border-ink/40 p-6">
              {upcoming ? (
                <>
                  <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Starts in
                  </p>
                  <Countdown to={event.startsAt} compact />
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-primary px-5 py-3 font-bold text-primary-foreground shadow-[var(--shadow-hard)] transition-transform hover:-translate-y-0.5"
                  >
                    Register on GDG community{" "}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </a>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  This one has wrapped. Check out what's coming up next below.
                </p>
              )}
              <button
                type="button"
                onClick={share}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-card px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
              >
                {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}{" "}
                {copied ? "Link copied!" : "Copy event link"}
              </button>
            </div>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-20" aria-labelledby="more">
          <h2 id="more" className="font-display text-3xl font-extrabold tracking-tight">
            More coming up
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {more.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        </section>
      )}

      <GarudaFooter
        pose="detail"
        says={
          upcoming ? (
            <>See you there. Bring your laptop!</>
          ) : (
            <>Missed it? I took notes. See you at the next one!</>
          )
        }
      />
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 border-ink bg-page-soft">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
          {label}
        </dt>
        <dd className="font-semibold leading-snug">{value}</dd>
      </div>
    </div>
  );
}
