import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { COLOR, pageForPath, type PageDef } from "@/lib/brand";

/**
 * Between pages, two bracket-shaped panels snap shut (page colour + ink),
 * flash the destination's icon and name, then open again on the new page.
 */
export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const prev = useRef(pathname);
  const [tx, setTx] = useState<{ id: number; page: PageDef } | null>(null);

  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTx({ id: Date.now(), page: pageForPath(pathname) });
    const t = window.setTimeout(() => setTx(null), 1000);
    return () => window.clearTimeout(t);
  }, [pathname]);

  if (!tx) return null;
  const Icon = tx.page.icon;
  return (
    <div
      key={tx.id}
      aria-hidden="true"
      style={{ ["--pt-color" as string]: COLOR[tx.page.color].cssVar }}
    >
      <div className="pt-panel pt-left" />
      <div className="pt-panel pt-right" />
      <div className="pt-badge">
        <div className="flex flex-col items-center gap-3">
          <span
            className={`grid h-20 w-20 place-items-center rounded-full border-[3px] border-ink bg-paper shadow-[var(--shadow-hard)] ${COLOR[tx.page.color].ink}`}
          >
            <Icon className="h-9 w-9" strokeWidth={2.4} />
          </span>
          <span className="rounded-full border-2 border-ink bg-paper px-4 py-1 font-mono text-sm font-semibold text-foreground">
            ‹ {tx.page.label.toLowerCase()} ›
          </span>
        </div>
      </div>
    </div>
  );
}
