import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Cloud,
  Code2,
  FlaskConical,
  GitPullRequest,
  MapPin,
  ShieldCheck,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Countdown } from "@/components/site/Countdown";
import { HandArrow, Scribble } from "@/components/site/Doodles";
import { EventCard } from "@/components/site/EventCard";
import { GarudaFooter } from "@/components/site/GarudaFooter";
import { PageHero } from "@/components/site/PageHero";
import { COLOR } from "@/lib/brand";
import {
  CHAPTER,
  COMMUNITY_LINKS,
  DOMAINS,
  EVENTS,
  dateParts,
  sortEvents,
  type GdgEvent,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GDG on Campus RVCE | Learn, build, ship together" },
      {
        name: "description",
        content:
          "GDG on Campus RV College of Engineering, Bengaluru: workshops, hackathons, study jams and research for student developers.",
      },
      { property: "og:title", content: "GDG on Campus RVCE | Learn, build, ship together" },
      {
        property: "og:description",
        content: "The student developer community at RV College of Engineering, Bengaluru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const DOMAIN_ICON: Record<string, LucideIcon> = {
  "Machine Learning": Brain,
  "Open Source": GitPullRequest,
  "Competitive Programming": Trophy,
  Research: FlaskConical,
  Cloud: Cloud,
  Cybersecurity: ShieldCheck,
  Development: Code2,
};

function HomePage() {
  const { upcoming, past } = sortEvents(EVENTS);
  const next = upcoming[0];
  const recap = past.find((e) => e.recap);

  return (
    <div data-page="home">
      <PageHero
        page="home"
        eyebrow="GDG on Campus · RVCE"
        ticker={[
          "learn",
          "build",
          "ship",
          "repeat",
          "study jams",
          "hackathons",
          "open source",
          "research",
        ]}
        title={
          <>
            <span className="marker [--marker:var(--g-blue-soft)]">Learn</span> it.{" "}
            <span className="marker [--marker:var(--g-red-soft)]">Build</span> it.
            <br />
            <span className="relative inline-block">
              Ship it
              <Scribble
                className="absolute -bottom-3 left-0 h-5 w-full"
                color="var(--g-yellow)"
                delay="0.9s"
              />
            </span>{" "}
            <span className="text-g-green-ink">together.</span>
          </>
        }
        lead={
          <>
            GDG RVCE is where students at RV College of Engineering explore, collaborate and build
            technology with real-world impact, through workshops, hackathons, study jams and
            research.
          </>
        }
        note="first-years very welcome!"
        aside={next && <NextUpTicket event={next} />}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/events"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-primary px-6 py-3 font-bold text-primary-foreground shadow-[var(--shadow-hard)] transition-transform hover:-translate-y-0.5"
          >
            Explore events{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-card px-6 py-3 font-bold shadow-[var(--shadow-hard)] transition-transform hover:-translate-y-0.5"
          >
            Meet the team
          </Link>
          <a
            href={CHAPTER.communityUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2 py-3 font-semibold underline decoration-2 underline-offset-4 hover:decoration-g-blue"
          >
            Join the chapter <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </PageHero>

      {/* What we do: bento */}
      <section className="mx-auto max-w-6xl px-4 pt-20" aria-labelledby="domains">
        <SectionHead
          id="domains"
          kicker="01 · what we do"
          title="Seven ways to get your hands dirty"
          note="pick one. or all seven."
        />
        <div className="mt-10 grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAINS.map((d, i) => {
            const Icon = DOMAIN_ICON[d.name] ?? Code2;
            const big = i === 0;
            const filled = i % 3 === 0;
            return (
              <article
                key={d.name}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink p-5 shadow-[var(--shadow-hard)] transition-transform duration-300 hover:-translate-y-1",
                  filled ? COLOR[d.color].fill : cn("bg-card", ""),
                  big && "sm:col-span-2 lg:row-span-2",
                  i >= DOMAINS.length - 2 && "lg:col-span-2",
                )}
              >
                <span
                  className={cn(
                    "grid h-12 w-12 place-items-center rounded-xl border-2 border-ink transition-transform group-hover:-rotate-12",
                    filled ? "bg-paper text-foreground" : COLOR[d.color].fill,
                  )}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div className="mt-6">
                  <h3
                    className={cn(
                      "font-display font-extrabold leading-tight tracking-tight",
                      big ? "text-4xl md:text-5xl" : "text-2xl",
                    )}
                  >
                    {d.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      filled ? "font-medium" : "text-muted-foreground",
                    )}
                  >
                    {d.blurb}
                  </p>
                </div>
                {big && (
                  <>
                    <span
                      className="hand absolute right-5 top-5 rotate-6 text-2xl"
                      aria-hidden="true"
                    >
                      most popular ✦
                    </span>
                    <pre
                      className="my-6 hidden overflow-hidden rounded-xl border-2 border-ink bg-paper p-4 font-mono text-sm leading-relaxed text-foreground shadow-[var(--shadow-hard-sm)] sm:block"
                      aria-hidden="true"
                    >
                      <span className="text-muted-foreground"># study_jam.py</span>
                      {"\n"}
                      <span className="text-g-blue-ink">model</span> = train(curiosity, friends)
                      {"\n"}
                      model.fit(<span className="text-g-red-ink">weekends</span>, epochs=
                      <span className="text-g-green-ink">∞</span>){"\n"}
                      ship(model) <span className="text-muted-foreground"># ✓ demo day</span>
                    </pre>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Upcoming */}
      <section className="mx-auto max-w-6xl px-4 pt-24" aria-labelledby="upcoming">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead id="upcoming" kicker="02 · on the calendar" title="Coming up next" />
          <Link
            to="/events"
            className="group inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-4"
          >
            All events{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {upcoming.slice(0, 3).map((e) => (
            <EventCard key={e.slug} event={e} />
          ))}
        </div>
      </section>

      {/* Latest recap */}
      {recap?.recap && (
        <section className="mx-auto max-w-6xl px-4 pt-24" aria-labelledby="recap">
          <SectionHead id="recap" kicker="03 · latest recap" title="In case you missed it" />
          <div className="relative mt-10 grid gap-8 rounded-3xl border-2 border-ink bg-card p-6 shadow-[var(--shadow-hard-lg)] md:grid-cols-[1.1fr_1fr] md:p-10">
            <span className="tape -top-3 left-10 -rotate-6" aria-hidden="true" />
            <span className="tape -top-3 right-10 rotate-6" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-g-red-ink">
                {dateParts(recap.date).day} {dateParts(recap.date).month}{" "}
                {dateParts(recap.date).year} · {recap.venue}
              </p>
              <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
                {recap.title}
              </h3>
              <p className="hand mt-5 text-3xl leading-snug">“{recap.recap.headline}”</p>
              <Link
                to="/events/$slug"
                params={{ slug: recap.slug }}
                className="group mt-8 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-g-red px-5 py-2.5 font-bold text-on-color shadow-[var(--shadow-hard-sm)] transition-transform hover:-translate-y-0.5"
              >
                Read the recap{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <ul className="grid gap-4">
              {recap.recap.takeaways.map((t, i) => (
                <li
                  key={t}
                  className={cn(
                    "rounded-xl border-2 border-ink p-4 text-sm font-medium leading-relaxed shadow-[var(--shadow-hard-sm)] transition-transform hover:rotate-0",
                    [
                      "bg-g-yellow-soft -rotate-1",
                      "bg-g-blue-soft rotate-1 md:ml-6",
                      "bg-g-green-soft -rotate-[0.5deg]",
                    ][i % 3],
                  )}
                >
                  <span className="hand mr-2 text-xl">#{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Community */}
      <section className="mx-auto max-w-6xl px-4 pt-24" aria-labelledby="community">
        <SectionHead id="community" kicker="04 · find us" title="Hang out with the community" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITY_LINKS.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={cn(
                "group flex flex-col gap-6 rounded-2xl border-2 border-ink bg-card p-5 shadow-[var(--shadow-hard)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-hard-lg)]",
                i % 2 ? "lg:mt-6" : "",
              )}
            >
              <span
                className={cn("h-3 w-12 rounded-full border-2 border-ink", COLOR[l.color].fill)}
                aria-hidden="true"
              />
              <span>
                <span className="flex items-center justify-between font-display text-xl font-extrabold">
                  {l.label}{" "}
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform group-hover:rotate-45"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{l.note}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <GarudaFooter
        pose="home"
        says={<>Here, this badge has your name on it. Come build with us!</>}
      />
    </div>
  );
}

function SectionHead({
  id,
  kicker,
  title,
  note,
}: {
  id: string;
  kicker: string;
  title: string;
  note?: string;
}) {
  return (
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-page-ink">
        {kicker}
      </p>
      <h2 id={id} className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
        {title}
      </h2>
      {note && (
        <p className="hand mt-1 flex items-center gap-1 text-2xl text-muted-foreground">
          <HandArrow className="h-7 w-10 rotate-12" /> {note}
        </p>
      )}
    </div>
  );
}

function NextUpTicket({ event }: { event: GdgEvent }) {
  const d = dateParts(event.date);
  return (
    <div className="relative lg:justify-self-end">
      <span className="hand absolute -top-9 left-4 z-10 -rotate-3 text-2xl text-g-red-ink">
        next up! ↓
      </span>
      <div className="relative w-full max-w-md rotate-[1.5deg] rounded-3xl border-2 border-ink bg-card shadow-[var(--shadow-hard-lg)] transition-transform duration-300 hover:rotate-0">
        <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
        <div className="flex items-center justify-between gap-3 rounded-t-[1.35rem] border-b-2 border-dashed border-ink/60 bg-g-blue px-5 py-4 text-on-color">
          <span className="font-mono text-xs font-bold uppercase tracking-widest">
            {event.track}
          </span>
          <span className="font-mono text-xs font-bold uppercase tracking-widest">
            {d.weekday} {d.day} {d.month}
          </span>
        </div>
        <div className="p-5">
          <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight">
            {event.title}
          </h2>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {event.venue}
          </p>
          <Countdown to={event.startsAt} className="mt-5" compact />
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/events/$slug"
              params={{ slug: event.slug }}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Details <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-g-yellow px-4 py-2 text-sm font-bold text-on-color transition-transform hover:-translate-y-0.5"
            >
              Register <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
