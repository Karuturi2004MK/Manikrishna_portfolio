import { Brain, Code2, Database, Layers, Wrench, type LucideIcon } from "lucide-react";
import { SKILL_GROUPS, type SkillIcon } from "../data/portfolio";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";

const ICONS: Record<SkillIcon, LucideIcon> = { brain: Brain, code: Code2, layers: Layers, database: Database, wrench: Wrench };

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad band">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          eyebrow="My tech stack"
          title="Technical Skills"
          subtitle="Technologies and tools I work with to build intelligent applications."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = ICONS[g.icon];
            return (
              <AnimatedCard key={g.title} delay={i * 80} className={i === 0 ? "md:col-span-2 lg:col-span-2 lg:row-span-1" : ""}>
                <article className="group glass glass-hover h-full rounded-2xl p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/15 text-violet transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-cyan">
                        <Icon size={22} aria-hidden />
                      </span>
                      <h3 className="text-lg font-semibold">{g.title}</h3>
                    </div>
                    <span className="text-sm font-medium text-muted" aria-label={`${g.skills.length} skills`}>
                      {String(g.skills.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
