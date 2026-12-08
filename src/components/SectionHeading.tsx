import AnimatedCard from "./AnimatedCard";

type Props = { eyebrow: string; title: string; subtitle?: string; id?: string; align?: "left" | "center" };

export default function SectionHeading({ eyebrow, title, subtitle, id, align = "left" }: Props) {
  return (
    <AnimatedCard className={`mb-14 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="accent mb-5 flex items-center gap-4 font-mono text-sm font-medium uppercase tracking-[0.3em]">
        <span aria-hidden className="h-px w-14 grad-bg" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">{title}</h2>
      {subtitle && <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </AnimatedCard>
  );
}
