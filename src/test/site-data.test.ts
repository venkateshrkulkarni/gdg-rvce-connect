import { describe, expect, it } from "vitest";
import { EVENTS, filterEvents, isUpcoming, sortEvents, dateParts } from "@/lib/site-data";

const NOW = new Date("2026-11-21T14:00:00Z");

describe("events", () => {
  it("splits upcoming and past around the current time", () => {
    const { upcoming, past } = sortEvents(EVENTS, NOW);
    expect(upcoming[0]?.slug).toBe("build-with-gemini-study-jam");
    expect(past[0]?.slug).toBe("resume-building-overleaf-ai-studio");
    expect(upcoming.every((e) => isUpcoming(e, NOW))).toBe(true);
  });

  it("filters by search text, track and format together", () => {
    expect(filterEvents(EVENTS, { query: "gemini" }).map((e) => e.slug)).toEqual([
      "build-with-gemini-study-jam",
    ]);
    expect(filterEvents(EVENTS, { track: "Cloud", mode: "Online" }).map((e) => e.slug)).toEqual([
      "cloud-run-from-zero",
    ]);
  });

  it("formats dates without depending on the viewer's timezone", () => {
    expect(dateParts("2026-12-05")).toEqual({
      day: "05",
      month: "Dec",
      year: "2026",
      weekday: "Sat",
    });
  });
});
