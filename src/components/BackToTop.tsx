import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Floating button (appears after scrolling). */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`btn-primary fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full transition duration-300 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={18} aria-hidden />
    </button>
  );
}
