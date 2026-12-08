import { useEffect, useState } from "react";

/** true when the file exists and the server did not fall back to index.html. */
export function useResumeAvailable(url: string) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    fetch(url, { cache: "no-store" })
      .then((r) => {
        const type = (r.headers.get("content-type") ?? "").toLowerCase();
        if (live) setOk(r.ok && !type.includes("text/html"));
      })
      .catch(() => live && setOk(false));
    return () => { live = false; };
  }, [url]);
  return ok;
}
