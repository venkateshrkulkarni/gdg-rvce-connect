import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('gdg-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');if(sessionStorage.getItem('gdg-rvce-intro'))document.documentElement.dataset.intro='seen';}catch(e){}})();`;

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("gdg-theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light sketchbook theme" : "Switch to dark blueprint theme"}
      title={dark ? "Sketchbook (light)" : "Blueprint (dark)"}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-g-yellow text-on-color shadow-[var(--shadow-hard-sm)] transition-transform hover:-translate-y-0.5 active:translate-y-0",
        className,
      )}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
