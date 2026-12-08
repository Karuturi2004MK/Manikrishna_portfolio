import { ArrowUp, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../data/portfolio";
import { gmailCompose } from "../lib/contact";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-bg2/60 px-5 py-12 backdrop-blur-xl sm:px-8">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <p className="text-lg font-bold tracking-tight">KARUTURI SRI MANI KRISHNA</p>
            <p className="mt-1 text-sm text-muted">{PROFILE.tagline}</p>
            <a href={gmailCompose(PROFILE.email)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cyan">
              <Mail size={16} aria-hidden /> {PROFILE.email}
            </a>
            <SocialLinks className="mt-5" />
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.id}><a href={`#${l.id}`} className="text-muted transition-colors hover:text-cyan">{l.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[color:var(--border)] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">© 2026 Karuturi Sri Mani Krishna. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn btn-ghost !py-2"
          >
            <ArrowUp size={16} aria-hidden /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
