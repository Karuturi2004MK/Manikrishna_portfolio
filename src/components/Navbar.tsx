import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_IDS, NAV_LINKS, PROFILE } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import type { Theme } from "../hooks/useTheme";
import ThemeToggle from "./ThemeToggle";

type Props = { theme: Theme; onToggleTheme: () => void; resumeAvailable: boolean | null };

export default function Navbar({ theme, onToggleTheme, resumeAvailable }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const resumeClass = "btn btn-primary !px-4 !py-2";
  const resume =
    resumeAvailable ? (
      <a href={PROFILE.resume} download className={resumeClass}><Download size={16} aria-hidden /> Resume</a>
    ) : (
      <span className={`${resumeClass} cursor-not-allowed opacity-50`} aria-disabled="true" title="Resume not uploaded yet">Resume</span>
    );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled || open ? "border-[color:var(--border)] bg-bg/75" : "border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex shrink-0 rounded-full" onClick={() => setOpen(false)}>
          <img
            src="/mkphoto.jpeg"
            alt="Sri Mani Krishna - Home"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border-2 border-cyan object-cover object-top"
          />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 hover:text-fg ${
                  active === l.id ? "text-fg" : "text-muted"
                }`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full grad-bg transition-transform duration-300 ${
                    active === l.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <div className="hidden sm:block">{resume}</div>
          <button
            type="button"
            className="glass flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 pb-5 pt-1 sm:px-8">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active === l.id ? "bg-violet/15 text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">{resume}</li>
          </ul>
        </div>
      </div>
    </header>
  );
}