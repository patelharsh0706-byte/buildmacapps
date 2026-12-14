"use client";

import { useEffect, useState } from "react";

type Stats = { downloads: number; visits: number };

/** Counts up from 0 to `to` over about a second. */
function useCountUp(to: number | null) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (to === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return n;
}

/**
 * Live download and visit counts. A visit is counted once per browser tab session
 * (remembered in sessionStorage, not a cookie), so reloading doesn't add to it.
 */
export function Counters({ page }: { page: string }) {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const key = `bma-visit:${page}`;
    const counted = sessionStorage.getItem(key);
    const request = counted
      ? fetch("/api/stats")
      : fetch("/api/stats", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ page }) });
    request
      .then((r) => r.json())
      .then((s: Stats) => {
        if (!counted) sessionStorage.setItem(key, "1");
        setStats(s);
      })
      .catch(() => {});
  }, [page]);

  const downloads = useCountUp(stats ? stats.downloads : null);
  const visits = useCountUp(stats ? stats.visits : null);
  const format = (n: number) => n.toLocaleString("en-US");

  return (
    <div
      className="mx-auto mt-8 inline-flex items-stretch divide-x divide-line rounded-2xl border border-line bg-card/80 shadow-sm backdrop-blur"
      aria-live="polite"
    >
      {[
        { label: "downloads", value: downloads },
        { label: "visits", value: visits },
      ].map((c) => (
        <div key={c.label} className="px-6 py-3 text-center">
          <span className="block font-mono text-2xl font-semibold tabular-nums tracking-tight">
            {stats ? format(c.value) : "—"}
          </span>
          <span className="mt-0.5 flex items-center justify-center gap-1.5 text-xs text-muted">
            {c.label === "downloads" && <span className="v2-live-dot" />}
            {c.label}
          </span>
        </div>
      ))}
    </div>
  );
}
