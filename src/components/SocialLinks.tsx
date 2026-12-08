import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import type { ReactNode } from "react";
import { SOCIALS, type SocialId } from "../data/portfolio";

const svgProps = { viewBox: "0 0 24 24", width: 20, height: 20, "aria-hidden": true } as const;
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS: Record<SocialId, ReactNode> = {
  github: <Github size={20} aria-hidden />,
  linkedin: <Linkedin size={20} aria-hidden />,
  instagram: <Instagram size={20} aria-hidden />,
  facebook: <Facebook size={20} aria-hidden />,
  x: (
    <svg {...svgProps} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  substack: (
    <svg {...svgProps} fill="currentColor">
      <rect x="4" y="2.5" width="16" height="2.2" />
      <rect x="4" y="7" width="16" height="2.2" />
      <path d="M4 11.5h16V22l-8-4.5L4 22z" />
    </svg>
  ),
  quora: (
    <svg {...svgProps} {...stroke}>
      <circle cx="11.5" cy="11" r="7.5" />
      <path d="M14 15.5l3 4.5M9 9.5c0-1.5 5-1.5 5 1.5s-5 3-5 .5" />
    </svg>
  ),
  reddit: (
    <svg {...svgProps} {...stroke}>
      <ellipse cx="12" cy="14" rx="7.5" ry="5" />
      <circle cx="9.3" cy="13.3" r=".6" fill="currentColor" />
      <circle cx="14.7" cy="13.3" r=".6" fill="currentColor" />
      <path d="M9.5 16c1.4 1 3.6 1 5 0M12 9l1-4.5 3.5.8" />
      <circle cx="17.5" cy="5.5" r="1.2" />
      <circle cx="4.5" cy="11" r="1.5" />
      <circle cx="19.5" cy="11" r="1.5" />
    </svg>
  ),
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.id}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
            title={s.label}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted hover:-translate-y-1 hover:border-cyan/60 hover:text-cyan"
          >
            {ICONS[s.id]}
          </a>
        </li>
      ))}
    </ul>
  );
}
