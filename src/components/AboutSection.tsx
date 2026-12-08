import { MapPin } from "lucide-react";
import { PROFILE, STATS } from "../data/portfolio";
import { useCountUp } from "../hooks/useCountUp";
import { useReveal } from "../hooks/useReveal";
import AnimatedCard from "./AnimatedCard";
import ProfilePhoto from "./ProfilePhoto";
import SectionHeading from "./SectionHeading";

function StatCard({ value, decimals, label, delay }: { value: number; decimals: number; label: string; delay: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const n = useCountUp(value, shown, decimals);
  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      <div className="glass glass-hover flex h-full min-h-[11rem] flex-col justify-between rounded-3xl p-7">
        <p className="grad-text text-5xl font-extrabold leading-none sm:text-6xl" aria-label={`${value} ${label}`}>{n}</p>
        <p className="mt-6 text-base text-muted">{label}</p>
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow="Get to know me" title="About Me" />
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <AnimatedCard>
            <p className="text-lg leading-[1.9] text-muted">{PROFILE.about}</p>

            <div className="glass mt-10 flex items-center gap-5 rounded-3xl p-5 sm:p-6">
              <div className="shrink-0 rounded-2xl p-0.5 grad-bg">
                <div className="h-24 w-24 overflow-hidden rounded-[0.9rem] bg-bg2 sm:h-28 sm:w-28">
                  <ProfilePhoto className="h-full w-full object-cover object-top" />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-xl font-bold sm:text-2xl">{PROFILE.name}</p>
                <p className="mt-1 text-sm text-muted sm:text-base">{PROFILE.fullTagline}</p>
                <p className="accent mt-3 flex items-center gap-2 text-sm font-medium">
                  <MapPin size={15} aria-hidden /> B.Tech. CSE · Vel Tech, Chennai
                </p>
              </div>
            </div>
          </AnimatedCard>

          <div className="grid gap-5 sm:grid-cols-2">
            {STATS.map((s, i) => (
              <StatCard key={s.label} {...s} delay={i * 90} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
