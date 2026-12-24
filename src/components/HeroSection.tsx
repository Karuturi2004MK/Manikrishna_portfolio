import { Download, Github, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { useTyping } from "../hooks/useTyping";
import ProfilePhoto from "./ProfilePhoto";
import SocialLinks from "./SocialLinks";

const HERO_TECH = ["Python", "LangChain", "LangGraph", "RAG", "FastAPI", "ChromaDB"];

export default function HeroSection({ resumeAvailable }: { resumeAvailable: boolean | null }) {
  const role = useTyping(PROFILE.roles);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-screen items-center px-5 pb-16 pt-28 sm:px-8">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="order-2 lg:order-1">
          <p className="accent mb-4 flex items-center gap-4 font-mono text-sm font-medium uppercase tracking-[0.3em]">
            <span aria-hidden className="h-px w-14 grad-bg" /> Hello, I'm
          </p>
          <h1 id="hero-title" className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="block">Karuturi</span>
            <span className="grad-text block w-fit">Sri Mani Krishna</span>
          </h1>

          <p className="mt-5 flex h-9 items-center text-xl font-semibold sm:text-2xl" aria-label={PROFILE.roles.join(", ")}>
            <span aria-hidden className="accent">{role}</span>
            <span aria-hidden className="ml-1 inline-block h-6 w-0.5 animate-blink bg-cyan" />
          </p>

          <p className="mt-5 max-w-xl text-lg font-medium leading-snug sm:text-xl">{PROFILE.headline}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{PROFILE.intro}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Core technologies">
            {HERO_TECH.map((t) => <li key={t} className="chip">{t}</li>)}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {resumeAvailable ? (
              <a href={PROFILE.resume} download="Karuturi-Manikrishna-Resume.pdf" className="btn btn-primary"><Download size={18} aria-hidden /> Download Resume</a>
            ) : (
              <button type="button" disabled className="btn btn-primary cursor-not-allowed opacity-50" title="Add resume.pdf to the public folder">
                <Download size={18} aria-hidden /> {resumeAvailable === null ? "Checking resume…" : "Resume unavailable"}
              </button>
            )}
            <a href="#contact" className="btn btn-ghost"><Mail size={18} aria-hidden /> Contact Me</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github size={18} aria-hidden /> View GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <SocialLinks className="mt-8" />
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative animate-float">
            <div aria-hidden className="absolute -inset-8 rounded-full grad-bg opacity-25 blur-3xl" />
            <div aria-hidden className="absolute -inset-4 rounded-full border border-violet/30" />
            <div className="relative rounded-full p-1.5 grad-bg">
              <div className="h-64 w-64 overflow-hidden rounded-full bg-bg2 sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem]">
                <ProfilePhoto eager className="h-full w-full object-cover object-top" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
