import { useEffect, useState } from "react";

export function useTyping(words: readonly string[], type = 70, erase = 40, pause = 1400) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [text, setText] = useState(reduced ? words[0] : "");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const word = words[i % words.length];
    let t = 0;
    if (!deleting && text === word) t = window.setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === "") { setDeleting(false); setI((n) => n + 1); }
    else t = window.setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? erase : type);
    return () => window.clearTimeout(t);
  }, [text, deleting, i, words, reduced, type, erase, pause]);

  return text;
}
