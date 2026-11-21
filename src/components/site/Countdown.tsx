import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

/** Client-only countdown (renders dashes during SSR to avoid hydration mismatch). */
export function Countdown({
  to,
  className,
  compact = false,
}: {
  to: string;
  className?: string;
  compact?: boolean;
}) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [to]);

  const p = left === null ? null : parts(left);
  const cells: [string, number | undefined][] = [
    ["days", p?.d],
    ["hrs", p?.h],
    ["min", p?.m],
    ["sec", p?.s],
  ];
  return (
    <div
      className={cn("flex gap-2", className)}
      role="timer"
      aria-label="Time until the event starts"
    >
      {cells.map(([label, v]) => (
        <div
          key={label}
          className={cn(
            "flex flex-col items-center rounded-lg border-2 border-ink bg-card shadow-[var(--shadow-hard-sm)]",
            compact ? "min-w-12 px-1.5 py-1" : "min-w-16 px-2 py-2",
          )}
        >
          <span
            className={cn("font-mono font-bold tabular-nums", compact ? "text-lg" : "text-2xl")}
          >
            {v === undefined ? "--" : String(v).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
