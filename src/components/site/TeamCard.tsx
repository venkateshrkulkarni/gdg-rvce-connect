import { AtSign, Code2 } from "lucide-react";
import { COLOR } from "@/lib/brand";
import type { Member } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const BLOBS = [
  "M44 6c18-4 40 6 46 26s-2 44-22 52-46 2-56-16S26 10 44 6Z",
  "M50 4c20 2 42 16 42 40S72 92 48 92 6 76 6 50 30 2 50 4Z",
  "M38 8c20-8 50 0 54 24s-6 50-30 56S8 80 6 56 18 16 38 8Z",
];

/**
 * Profile card. The avatar starts as a pencil outline and fills with the
 * member's Google colour when you hover or tab into the card (always filled on
 * touch screens).
 */
export function TeamCard({ member, index }: { member: Member; index: number }) {
  const c = COLOR[member.color];
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const tilt =
    index % 3 === 0
      ? "hover:-rotate-1"
      : index % 3 === 1
        ? "hover:rotate-1"
        : "hover:-rotate-[0.5deg]";

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-2xl border-2 border-ink bg-card p-5 shadow-[var(--shadow-hard)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hard-lg)] focus-within:-translate-y-1 focus-within:shadow-[var(--shadow-hard-lg)]",
        tilt,
      )}
    >
      <div className="flex items-start gap-4">
        <div className="relative h-24 w-24 shrink-0">
          <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
            <path
              d={BLOBS[index % BLOBS.length]}
              className={cn("fill-transparent stroke-ink transition-all duration-500", c.hoverFill)}
              strokeWidth="2.5"
              strokeDasharray="6 5"
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-3xl font-extrabold tracking-tight transition-colors duration-500 group-hover:text-on-color group-focus-within:text-on-color [@media(hover:none)]:text-on-color">
            {initials}
          </span>
          <span
            className="absolute -right-1 -top-1 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper text-lg shadow-[var(--shadow-hard-sm)] transition-transform group-hover:rotate-12"
            aria-hidden="true"
          >
            {member.emoji}
          </span>
        </div>
        <div className="min-w-0 pt-2">
          <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight">
            {member.name}
          </h3>
          <p className={cn("mt-1 font-mono text-xs font-bold uppercase tracking-wider", c.ink)}>
            {member.role}
          </p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
      <div className="mt-4 flex items-center gap-2 border-t-2 border-dashed border-ink/25 pt-3">
        <span className="hand mr-auto text-lg text-muted-foreground">say hi →</span>
        {member.links.github && (
          <a
            href={member.links.github}
            aria-label={`${member.name} code profile (sample link)`}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper transition-transform hover:-translate-y-0.5"
          >
            <Code2 className="h-4 w-4" />
          </a>
        )}
        {member.links.linkedin && (
          <a
            href={member.links.linkedin}
            aria-label={`${member.name} professional profile (sample link)`}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper transition-transform hover:-translate-y-0.5"
          >
            <AtSign className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
