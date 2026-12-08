import { Award } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolio";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";

export default function CertificationsSection() {
  return (
    <section id="certifications" aria-labelledby="cert-title" className="section-pad">
      <div className="container-x">
        <SectionHeading id="cert-title" eyebrow="Continuous learning" title="Certifications" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <li key={c.title}>
              <AnimatedCard delay={i * 80} className="h-full">
                <article className="group glass glass-hover flex h-full items-start gap-4 rounded-2xl p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet transition-transform duration-300 group-hover:-rotate-6 group-hover:text-cyan">
                    <Award size={24} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold leading-snug">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted">{c.org}</p>
                  </div>
                </article>
              </AnimatedCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
