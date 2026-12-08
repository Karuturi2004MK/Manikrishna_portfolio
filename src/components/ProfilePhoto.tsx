import { User } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/portfolio";

/** Tries common filenames in /public so a .jpg/.png/.webp upload still works. */
const CANDIDATES = [PROFILE.photo, "/mkphoto.jpg", "/mkphoto.JPG", "/mkphoto.JPEG", "/mkphoto.png", "/mkphoto.webp"];

export default function ProfilePhoto({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  const [i, setI] = useState(0);
  if (i >= CANDIDATES.length) {
    return (
      <div role="img" aria-label={PROFILE.photoAlt} className="flex h-full w-full items-center justify-center bg-bg2 text-muted">
        <User size={72} strokeWidth={1.2} aria-hidden />
      </div>
    );
  }
  return (
    <img
      key={CANDIDATES[i]}
      src={CANDIDATES[i]}
      alt={PROFILE.photoAlt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setI((n) => n + 1)}
      className={className}
    />
  );
}
