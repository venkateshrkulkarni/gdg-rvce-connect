import { cn } from "@/lib/utils";

/** Hand-drawn underline that draws itself in. */
export function Scribble({
  className,
  color = "var(--page)",
  delay = "0.4s",
}: {
  className?: string;
  color?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className={cn("pointer-events-none", className)}
      aria-hidden="true"
    >
      <path
        d="M4 16 C 60 6, 110 20, 160 11 S 250 6, 296 13"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        className="animate-draw"
        style={{ ["--len" as string]: 320, ["--delay" as string]: delay }}
      />
    </svg>
  );
}

export function HandArrow({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 50"
      className={cn("h-10 w-16", flip && "-scale-x-100", className)}
      aria-hidden="true"
    >
      <path
        d="M4 8 C 24 40, 50 44, 72 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M60 24 L73 30 L64 41"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Floating sketch doodles for page tops. */
export function FloatingDoodles() {
  const items = [
    {
      el: <path d="M10 4 L4 20 L10 36 M30 4 L36 20 L30 36" />,
      cls: "left-[4%] top-[22%] text-g-blue-ink",
      r: "-12deg",
      d: "0s",
    },
    {
      el: <path d="M20 2 L24 15 L38 15 L27 23 L31 37 L20 29 L9 37 L13 23 L2 15 L16 15 Z" />,
      cls: "right-[6%] top-[14%] text-g-yellow-ink",
      r: "10deg",
      d: "1.2s",
    },
    {
      el: (
        <path d="M14 4 C 4 4, 10 18, 4 20 C 10 22, 4 36, 14 36 M26 4 C 36 4, 30 18, 36 20 C 30 22, 36 36, 26 36" />
      ),
      cls: "right-[18%] bottom-[18%] text-g-green-ink",
      r: "6deg",
      d: "2s",
    },
    {
      el: <circle cx="20" cy="20" r="14" />,
      cls: "left-[42%] top-[8%] text-g-red-ink",
      r: "0deg",
      d: "0.6s",
    },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
      {items.map((it, i) => (
        <svg
          key={i}
          viewBox="0 0 40 40"
          className={cn("absolute h-10 w-10 animate-float opacity-60", it.cls)}
          style={{ ["--r" as string]: it.r, animationDelay: it.d }}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {it.el}
        </svg>
      ))}
    </div>
  );
}
