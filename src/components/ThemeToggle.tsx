import { Moon, Sun } from "lucide-react";
import type { Theme } from "../hooks/useTheme";

export default function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const toLight = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={toLight ? "Switch to light theme" : "Switch to dark theme"}
      className="glass flex h-10 w-10 items-center justify-center rounded-full hover:border-cyan/60"
    >
      {toLight ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
