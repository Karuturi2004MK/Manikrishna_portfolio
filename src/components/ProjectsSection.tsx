import { Activity, ArrowUpRight, BrainCircuit, Cpu, Fuel, Github, Lock, MapPin, Truck, Video, type LucideIcon } from "lucide-react";
import { PROFILE, PROJECTS, type ProjectIcon } from "../data/portfolio";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";

const ICONS: Record<ProjectIcon, LucideIcon> = {
  truck: Truck, pin: MapPin, fuel: Fuel, cpu: Cpu, activity: Activity, lock: Lock, video: Video, brain: BrainCircuit,
};

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad band">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          eyebrow="What I've built"
          title="Featured Projects"
          subtitle="Academic projects demonstrating my interest in software development, AI, and intelligent systems."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((p, i) => {
            const Main = ICONS[p.main];
            const [SideA, SideB] = p.side.map((k) => ICONS[k]);
            const num = String(i + 1).padStart(2, "0");
            return (
              <AnimatedCard key={p.title} delay={i * 100} className="h-full">
                <article className="group glass glass-hover flex h-full flex-col overflow-hidden rounded-3xl">
                  {/* visual header */}
                  <div
                    className="relative flex h-48 items-center justify-center border-b border-[color:var(--border)] bg-gradient-to-br from-violet/25 via-blue-500/10 to-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px), linear-gradient(135deg, rgba(139,92,246,.28), rgba(59,130,246,.08) 55%, transparent)",
                      backgroundSize: "28px 28px, 28px 28px, 100% 100%",
                    }}
                  >
                    <span aria-hidden className="absolute left-6 top-5 font-mono text-xs font-medium uppercase tracking-[0.3em] text-muted">Project</span>
                    <span aria-hidden className="grad-text absolute right-6 top-3 text-5xl font-extrabold opacity-60">{num}</span>
                    <div className="mt-6 flex items-center gap-4" aria-hidden>
                      <span className="flex h-14 w-14 translate-y-3 items-center justify-center rounded-2xl border border-[color:var(--border)] bg-bg/40 text-cyan backdrop-blur">
                        <SideA size={24} />
                      </span>
                      <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-blue-500 text-white shadow-[0_0_30px_rgba(139,92,246,0.55)] transition-transform duration-500 group-hover:scale-105">
                        <Main size={34} />
                      </span>
                      <span className="flex h-14 w-14 translate-y-3 items-center justify-center rounded-2xl border border-[color:var(--border)] bg-bg/40 text-cyan backdrop-blur">
                        <SideB size={24} />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-bold leading-snug sm:text-2xl">{p.title}</h3>
                    <ul className="mt-5 space-y-3 leading-relaxed text-muted">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2.5">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded-full border border-[color:var(--border)] bg-bg/30 px-4 py-1.5 font-mono text-xs text-cyan">{t}</li>
                      ))}
                    </ul>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2.5 pt-7 font-semibold transition-colors hover:text-cyan"
                    >
                      <Github size={20} aria-hidden /> Explore My GitHub Profile <ArrowUpRight size={16} aria-hidden />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
