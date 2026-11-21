import { cn } from "@/lib/utils";

/**
 * Placeholder brand mark: the "‹ ● ● ● ● ›" motif from the challenge brief.
 * Swap this for the official GDG logo file once organisers share brand assets
 * (the brief forbids redrawing the official logo).
 */
export function BracketMark({
  className,
  title = "GDG RVCE",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg viewBox="0 0 120 48" className={cn("h-8 w-auto", className)} role="img" aria-label={title}>
      <path
        d="M22 8 L6 24 L22 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M98 8 L114 24 L98 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="39" cy="24" r="6" fill="var(--g-blue)" />
      <circle cx="53" cy="24" r="6" fill="var(--g-red)" />
      <circle cx="67" cy="24" r="6" fill="var(--g-yellow)" />
      <circle cx="81" cy="24" r="6" fill="var(--g-green)" />
    </svg>
  );
}
