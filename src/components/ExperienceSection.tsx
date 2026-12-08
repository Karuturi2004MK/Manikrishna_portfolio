import { Briefcase, Cloud, Cpu, Sparkles, type LucideIcon } from "lucide-react";
import { EXPERIENCE, type ExperienceIcon } from "../data/portfolio";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";

const ICONS: Record<ExperienceIcon, LucideIcon> = { sparkles: Sparkles, briefcase: Briefcase, cpu: Cpu, cloud: Cloud };

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad">
      <div className="container-x">
        <SectionHeading id="experience-title" eyebrow="My professional journey" title="Experience" />
        <ol className="relative ml-4 border-l-2 border-transparent pl-8 sm:ml-6 sm:pl-12">
          {/* glowing timeline line */}
          <span aria-hidden className="absolute -left-px top-0 h-full w-0.5 rounded-full bg-gradient-to-b from-violet via-blue-500 to-cyan shadow-[0_0_14px_rgba(139,92,246,0.7)]" />
          {EXPERIENCE.map((e, i) => {
            const Icon = ICONS[e.icon];
            return (
              <li key={e.title} className="relative pb-10 last:pb-0">
                <span aria-hidden className="absolute -left-[3.15rem] top-6 flex h-9 w-9 items-center justify-center rounded-full border-2 border-violet bg-bg text-cyan shadow-[0_0_16px_rgba(34,211,238,0.45)] sm:-left-[4.15rem] sm:h-11 sm:w-11">
                  <Icon size={18} />
                </span>
                <AnimatedCard delay={i * 80}>
                  <article className="glass glass-hover rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div>
                        <h3 className="text-xl font-semibold">{e.title}</h3>
                        <p className="accent mt-1 font-medium">{e.company}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {e.current && <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-500">Current</span>}
                        <span className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-medium text-muted">{e.period}</span>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full grad-bg" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </AnimatedCard>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
