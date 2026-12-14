"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/lib/apps";

const pills = [
  { label: "Orbit", cls: "bg-[#16161a] text-white" },
  { label: "Tidy", cls: "bg-[#3fd4a6] text-[#0b3b2e]" },
  { label: "Your idea", cls: "bg-white text-[#16161a] border-2 border-dashed border-[#c9c6f5]" },
  { label: "Build Mac Apps", cls: "bg-gradient-to-b from-[#8f88ff] to-[#4338ca] text-white" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The stacked-apps section, driven by scroll like Perch's pills: it pins, each pill
 * drops onto the stack in turn, the stack settles, then the words come in.
 * Positions follow the scroll through a smoothed value, so motion never jumps.
 */
export function AppStack() {
  const outer = useRef<HTMLElement>(null);
  const pillEls = useRef<(HTMLSpanElement | null)[]>([]);
  const words = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let current = reduce ? 1 : 0;
    let frame = 0;

    const measure = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      target = clamp(-r.top / (r.height - window.innerHeight));
    };

    const draw = (p: number) => {
      const n = pills.length;
      pillEls.current.forEach((pill, i) => {
        if (!pill) return;
        // Each pill lands during its own slice of the first 70% of the scroll.
        const start = (i / n) * 0.55;
        const t = ease(clamp((p - start) / 0.22));
        // Once all have landed, the stack tightens a little.
        const settle = ease(clamp((p - 0.7) / 0.2));
        const gap = 66 - settle * 10;
        const y = (1 - t) * 520 + i * gap;
        const tilt = 28 + (1 - t) * 30;
        const spin = -6 - (1 - t) * 14 + settle * 2;
        pill.style.transform = `translate3d(-50%, ${y}px, 0) rotateX(${tilt}deg) rotateZ(${spin}deg)`;
        pill.style.opacity = String(clamp(t * 1.6));
      });
      if (words.current) {
        const w = ease(clamp((p - 0.62) / 0.25));
        words.current.style.opacity = String(w);
        words.current.style.transform = `translate3d(0, ${(1 - w) * 40}px, 0)`;
      }
    };

    const loop = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      draw(current);
      frame = current === target ? 0 : requestAnimationFrame(loop);
    };

    const onScroll = () => {
      measure();
      if (reduce) return draw(1);
      if (!frame) frame = requestAnimationFrame(loop);
    };

    measure();
    draw(reduce ? 1 : current);
    if (!reduce) current = target;
    draw(current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={outer} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
        <div className="v2-stack relative h-[300px] w-full max-w-md" aria-hidden>
          {pills.map((p, i) => (
            <span
              key={p.label}
              ref={(el) => {
                pillEls.current[i] = el;
              }}
              className={`v2-pill ${p.cls}`}
              style={{ opacity: 0 }}
            >
              {p.label}
            </span>
          ))}
        </div>
        <div ref={words} style={{ opacity: 0 }}>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            One app at a time.
            <br />
            Yours could be next.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Write code? Send one fix, one feature, or one clearer sentence in the docs.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contribute" className="rounded-full bg-fg px-6 py-3 font-semibold text-bg">
              Help build the next one
            </Link>
            <a href={site.github} className="rounded-full border border-line bg-card px-6 py-3 font-semibold">
              See the code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
