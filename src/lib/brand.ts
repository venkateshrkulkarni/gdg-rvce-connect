import { CalendarRange, House, Ticket, UsersRound, type LucideIcon } from "lucide-react";
import type { GColor } from "./site-data";

/** Static class strings per Google colour so Tailwind can see them. */
export const COLOR: Record<
  GColor,
  {
    fill: string;
    soft: string;
    ink: string;
    border: string;
    cssVar: string;
    marker: string;
    activeFill: string;
    hoverFill: string;
  }
> = {
  blue: {
    fill: "bg-g-blue text-on-color",
    soft: "bg-g-blue-soft",
    ink: "text-g-blue-ink",
    border: "border-g-blue",
    cssVar: "var(--g-blue)",
    marker: "[--marker:var(--g-blue-soft)]",
    activeFill: "group-data-[status=active]:bg-g-blue group-data-[status=active]:text-on-color",
    hoverFill:
      "group-hover:fill-g-blue group-focus-within:fill-g-blue [@media(hover:none)]:fill-g-blue",
  },
  red: {
    fill: "bg-g-red text-on-color",
    soft: "bg-g-red-soft",
    ink: "text-g-red-ink",
    border: "border-g-red",
    cssVar: "var(--g-red)",
    marker: "[--marker:var(--g-red-soft)]",
    activeFill: "group-data-[status=active]:bg-g-red group-data-[status=active]:text-on-color",
    hoverFill:
      "group-hover:fill-g-red group-focus-within:fill-g-red [@media(hover:none)]:fill-g-red",
  },
  yellow: {
    fill: "bg-g-yellow text-on-color",
    soft: "bg-g-yellow-soft",
    ink: "text-g-yellow-ink",
    border: "border-g-yellow",
    cssVar: "var(--g-yellow)",
    marker: "[--marker:var(--g-yellow-soft)]",
    activeFill: "group-data-[status=active]:bg-g-yellow group-data-[status=active]:text-on-color",
    hoverFill:
      "group-hover:fill-g-yellow group-focus-within:fill-g-yellow [@media(hover:none)]:fill-g-yellow",
  },
  green: {
    fill: "bg-g-green text-on-color",
    soft: "bg-g-green-soft",
    ink: "text-g-green-ink",
    border: "border-g-green",
    cssVar: "var(--g-green)",
    marker: "[--marker:var(--g-green-soft)]",
    activeFill: "group-data-[status=active]:bg-g-green group-data-[status=active]:text-on-color",
    hoverFill:
      "group-hover:fill-g-green group-focus-within:fill-g-green [@media(hover:none)]:fill-g-green",
  },
};

export type PageKey = "home" | "events" | "team" | "detail";

export type PageDef = {
  key: PageKey;
  label: string;
  icon: LucideIcon;
  color: GColor;
  dir: string;
  cmd: string;
};

export const PAGES: Record<PageKey, PageDef> = {
  home: {
    key: "home",
    label: "Home",
    icon: House,
    color: "blue",
    dir: "~/gdg-rvce",
    cmd: "./welcome.sh --to=you",
  },
  events: {
    key: "events",
    label: "Events",
    icon: CalendarRange,
    color: "red",
    dir: "~/gdg-rvce/events",
    cmd: "ls --upcoming --past",
  },
  team: {
    key: "team",
    label: "Team",
    icon: UsersRound,
    color: "green",
    dir: "~/gdg-rvce/team",
    cmd: "git shortlog --people --sort=vibes",
  },
  detail: {
    key: "detail",
    label: "Event",
    icon: Ticket,
    color: "yellow",
    dir: "~/gdg-rvce/events",
    cmd: "cat event.md",
  },
};

export const NAV: PageDef[] = [PAGES.home, PAGES.events, PAGES.team];

export function pageForPath(pathname: string): PageDef {
  if (pathname === "/" || pathname === "") return PAGES.home;
  if (pathname.startsWith("/events/")) return PAGES.detail;
  if (pathname.startsWith("/events")) return PAGES.events;
  if (pathname.startsWith("/team")) return PAGES.team;
  return PAGES.home;
}
