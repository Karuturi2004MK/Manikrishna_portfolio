import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/portfolio";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="section-pad">
      <div className="container-x">
        <SectionHeading id="education-title" eyebrow="My academic background" title="Education" />
        <ol className="space-y-5">
          {EDUCATION.map((e, i) => (
            <li key={e.degree}>
              <AnimatedCard delay={i * 90}>
                <article className="glass glass-hover grid items-center gap-5 rounded-2xl p-6 sm:grid-cols-[auto_1fr_auto] sm:p-7">
                  <span className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-cyan/10 text-cyan sm:flex">
                    <GraduationCap size={26} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold sm:text-xl">{e.degree}</h3>
                    <p className="mt-1 text-muted">{e.school}</p>
                    <p className="mt-1 text-sm text-muted">{e.place} · {e.period}</p>
                  </div>
                  <div className="rounded-xl border border-violet/40 bg-violet/10 px-5 py-3 text-center sm:min-w-[7rem]">
                    <p className="grad-text text-3xl font-extrabold">{e.score}</p>
                    <p className="text-xs text-muted">{e.scoreLabel}</p>
                  </div>
                </article>
              </AnimatedCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
