import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Scribble } from "@/components/site/Doodles";
import { GarudaFooter } from "@/components/site/GarudaFooter";
import { PageHero } from "@/components/site/PageHero";
import { TeamCard } from "@/components/site/TeamCard";
import { CHAPTER, TEAM, type Member } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team | GDG on Campus RVCE" },
      {
        name: "description",
        content: "Meet the organisers and vertical leads who run GDG on Campus RVCE.",
      },
      { property: "og:title", content: "Team | GDG on Campus RVCE" },
      {
        property: "og:description",
        content: "The students behind GDG RVCE's workshops, contests and study jams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamPage,
});

const GROUPS = ["All", ...Array.from(new Set(TEAM.map((m) => m.group)))] as (
  "All" | Member["group"]
)[];

function TeamPage() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const list = group === "All" ? TEAM : TEAM.filter((m) => m.group === group);

  return (
    <div data-page="team">
      <PageHero
        page="team"
        eyebrow="Organisers & vertical leads"
        ticker={[
          "organisers",
          "ai/ml",
          "cloud",
          "dev",
          "research",
          "cp",
          "security",
          "open source",
          "events",
        ]}
        title={
          <>
            The humans{" "}
            <span className="relative inline-block">
              behind
              <Scribble
                className="absolute -bottom-3 left-0 h-5 w-full"
                color="var(--g-green)"
                delay="0.8s"
              />
            </span>{" "}
            the brackets.
          </>
        }
        lead="Students who plan the jams, write the contest problems, review your first PR and make sure there are snacks."
        note="hover a card to colour it in"
      />

      <div className="mx-auto max-w-6xl px-4 pt-10">
        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2"
          role="group"
          aria-label="Filter by vertical"
        >
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={cn(
                "shrink-0 rounded-full border-2 px-3.5 py-1 font-mono text-xs font-bold transition-all",
                group === g
                  ? "border-ink bg-g-green text-on-color shadow-[var(--shadow-hard-sm)]"
                  : "border-ink/30 hover:border-ink",
              )}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m, i) => (
            <TeamCard key={m.id} member={m} index={i} />
          ))}
          <a
            href={CHAPTER.communityUrl}
            target="_blank"
            rel="noreferrer"
            className="dashed-sketch group flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center transition-colors hover:border-solid hover:border-ink hover:bg-g-green-soft"
          >
            <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-ink/60 font-display text-4xl font-extrabold text-muted-foreground transition-transform group-hover:rotate-90">
              +
            </span>
            <span className="font-display text-xl font-extrabold">This could be you</span>
            <span className="hand text-xl text-muted-foreground">
              join the chapter, then the core team ✦
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-bold underline">
              Become a member <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
        <p className="mt-6 font-mono text-xs text-muted-foreground">
          Names, photos and bios on this page are sample content.
        </p>
      </div>

      <GarudaFooter
        pose="team"
        says={<>Say hi to the crew! Want to be on this page next year?</>}
      />
    </div>
  );
}
