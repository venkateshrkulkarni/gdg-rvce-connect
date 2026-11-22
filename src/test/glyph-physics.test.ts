import { describe, expect, it } from "vitest";
import { stepBodies, type Body } from "@/lib/glyph-physics";

const body = (o: Partial<Body>): Body => ({ kind: "curly", ink: "x", r: 20, x: 100, y: 100, vx: 0, vy: 0, a: 0, va: 0, ...o });

describe("floating glyph physics", () => {
  it("bounces off the screen edge and stays inside", () => {
    const b = body({ x: 795, vx: 50 });
    stepBodies([b], 0.1, 800, 600);
    expect(b.vx).toBeLessThan(0);
    expect(b.x).toBeLessThanOrEqual(780);
  });

  it("two glyphs colliding head-on bounce back apart", () => {
    const p = body({ x: 100, vx: 40 });
    const q = body({ x: 135, vx: -40 });
    stepBodies([p, q], 0.016, 800, 600);
    expect(p.vx).toBeLessThan(0);
    expect(q.vx).toBeGreaterThan(0);
    expect(q.x - p.x).toBeGreaterThanOrEqual(39.9);
  });
});
