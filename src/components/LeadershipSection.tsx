import { Compass, Users, type LucideIcon } from "lucide-react";
import { LEADERSHIP, type LeadershipIcon } from "../data/portfolio";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";

const ICONS: Record<LeadershipIcon, LucideIcon> = { users: Users, compass: Compass };

/** Different treatment from Experience: two large side-by-side cards with a gradient top bar and big icon. */
export default function LeadershipSection() {
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="section-pad band">
      <div className="container-x">
        <SectionHeading id="leadership-title" eyebrow="Beyond technology" title="Leadership & Responsibility" />
        <div className="grid gap-6 md:grid-cols-2">
          {LEADERSHIP.map((l, i) => {
            const Icon = ICONS[l.icon];
            return (
              <AnimatedCard key={l.role} delay={i * 120}>
                <article className="glass glass-hover relative h-full overflow-hidden rounded-3xl p-7 sm:p-8">
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 grad-bg" />
                  <Icon aria-hidden size={120} strokeWidth={1} className="pointer-events-none absolute -right-6 -top-4 text-violet/10" />
                  <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl grad-bg text-white">
                    <Icon size={26} aria-hidden />
                  </span>
                  <p className="accent relative mt-5 text-sm font-semibold">{l.period}</p>
                  <h3 className="relative mt-1 text-2xl font-bold">{l.role}</h3>
                  <p className="relative mt-1 text-muted">{l.org}</p>
                  <ul className="relative mt-5 space-y-3 text-sm leading-relaxed text-muted">
                    {l.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full grad-bg" />
                        <span>{p}</span>
                      </li>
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
