import { cn } from "@/lib/utils";

/**
 * Official GDG logo, used exactly as supplied by the organisers
 * (background removed, never redrawn or recoloured).
 */
export function GdgLogo({
  className,
  title = "GDG on Campus RVCE",
}: {
  className?: string;
  /** Pass "" when the logo sits next to text that already names the chapter. */
  title?: string;
}) {
  return (
    <img
      src="/brand/gdg-logo.png"
      width={480}
      height={266}
      alt={title}
      draggable={false}
      className={cn("h-8 w-auto select-none", className)}
    />
  );
}
