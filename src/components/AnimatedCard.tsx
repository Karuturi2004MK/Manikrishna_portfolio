import type { CSSProperties, ElementType, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

type Props = { children: ReactNode; className?: string; delay?: number; as?: ElementType };

/** Wrapper that fades/slides its child in once, with optional stagger delay (ms). */
export default function AnimatedCard({ children, className = "", delay = 0, as: Tag = "div" }: Props) {
  const { ref, shown } = useReveal<HTMLElement>();
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  return (
    <Tag ref={ref} style={style} className={`reveal ${shown ? "in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
