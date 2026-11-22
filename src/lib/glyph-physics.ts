/** A floating glyph treated as a circle: position/velocity in px, angle in deg. */
export type Body<Ink extends string = string> = {
  kind: string;
  ink: Ink;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  a: number;
  va: number;
};

/** One physics step: move, bounce off viewport edges, resolve glyph-glyph collisions. */
export function stepBodies(bodies: Body[], dt: number, w: number, h: number) {
  for (const b of bodies) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.a += b.va * dt;
    if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
    else if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx); }
    if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy); }
    else if (b.y > h - b.r) { b.y = h - b.r; b.vy = -Math.abs(b.vy); }
  }
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const p = bodies[i]!;
      const q = bodies[j]!;
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      const overlap = p.r + q.r - dist;
      if (overlap <= 0) continue;
      const nx = dx / dist;
      const ny = dy / dist;
      const mp = p.r * p.r;
      const mq = q.r * q.r;
      // push apart in proportion to mass
      p.x -= nx * overlap * (mq / (mp + mq));
      p.y -= ny * overlap * (mq / (mp + mq));
      q.x += nx * overlap * (mp / (mp + mq));
      q.y += ny * overlap * (mp / (mp + mq));
      const vn = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
      if (vn <= 0) continue; // already separating
      const k = (2 * vn) / (mp + mq);
      p.vx -= k * mq * nx;
      p.vy -= k * mq * ny;
      q.vx += k * mp * nx;
      q.vy += k * mp * ny;
      // a little spin on impact
      p.va = -p.va + (Math.random() * 10 - 5);
      q.va = -q.va + (Math.random() * 10 - 5);
    }
  }
}

