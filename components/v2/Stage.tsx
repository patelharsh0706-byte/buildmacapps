"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icons";
import { MediaRing, songs } from "./MediaRing";
import { Ring } from "./Ring";

// DRAFT COPY: one scene per tab.
const scenes: { id: string; tab: string; icon: IconName; title: string; body: string }[] = [
  { id: "ring", tab: "Orbit", icon: "apps", title: "Everything, one ring away.", body: "Press ⌥ Space. Volume, apps, windows and settings open under your pointer." },
  { id: "tile", tab: "Window Tile", icon: "tile", title: "Tile the screen in one move.", body: "Columns or a grid. Pick which window goes where, and Untile puts it all back." },
  { id: "transit", tab: "Transit", icon: "transit", title: "Every window full screen, in one line.", body: "Swipe with two fingers or press ⌥S to slide from one app to the next." },
  { id: "media", tab: "Media", icon: "media", title: "Your music, without switching apps.", body: "Play, pause and skip Spotify or Music straight from the ring." },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** What every scene gets: whether it's showing, and how far through it the scroll is (0–1). */
type SceneProps = { active: boolean; progress: number };

type Win = { x: number; y: number; w: number; h: number; color: string };

function MockWindow({ win, label }: { win: Win; label?: string }) {
  return (
    <div
      className="absolute overflow-hidden rounded-[10px] shadow-lg transition-all duration-150 ease-out"
      style={{ left: `${win.x}%`, top: `${win.y}%`, width: `${win.w}%`, height: `${win.h}%`, background: win.color }}
    >
      <div className="flex h-[14%] min-h-3 items-center gap-1 bg-black/15 px-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/70" />
        ))}
        {label && <span className="ml-1 truncate text-[10px] font-medium text-white/85">{label}</span>}
      </div>
    </div>
  );
}

const scattered: Win[] = [
  { x: 6, y: 12, w: 40, h: 46, color: "#6a80e0" },
  { x: 30, y: 30, w: 38, h: 50, color: "#e89a64" },
  { x: 55, y: 14, w: 38, h: 44, color: "#6fb597" },
];
const tiled: Win[] = [
  { x: 1.5, y: 9, w: 31.5, h: 88, color: "#6a80e0" },
  { x: 34.25, y: 9, w: 31.5, h: 88, color: "#e89a64" },
  { x: 67, y: 9, w: 31.5, h: 88, color: "#6fb597" },
];

function RingScene({ active }: SceneProps) {
  const [sel, setSel] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setSel((s) => (s + 1) % 7), 1100);
    return () => clearInterval(t);
  }, [active]);
  return (
    <>
      {scattered.map((w, i) => (
        <MockWindow key={i} win={w} label={["Safari", "Notes", "Finder"][i]} />
      ))}
      <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 scale-[0.62] sm:scale-100">
        <Ring size={250} selected={sel} centerTitle="Orbit" centerSub="⌥ Space" />
      </div>
    </>
  );
}

/** Blends each window from where it's scattered to its column, by `t` (0–1). */
function blend(t: number): Win[] {
  return scattered.map((a, i) => {
    const b = tiled[i];
    const mix = (k: "x" | "y" | "w" | "h") => a[k] + (b[k] - a[k]) * t;
    return { x: mix("x"), y: mix("y"), w: mix("w"), h: mix("h"), color: a.color };
  });
}

function TileScene({ progress }: SceneProps) {
  // Scattered when the scene arrives; in place by 70% of the way through, then it holds.
  // Each window starts a little after the one before, so they fall in one by one.
  const t = (i: number) => ease(clamp((progress - 0.08 - i * 0.08) / 0.5));
  const wins = blend(0).map((_, i) => blend(t(i))[i]);
  const done = t(2) > 0.98;
  return (
    <>
      {wins.map((w, i) => (
        <MockWindow key={i} win={w} label={["Safari", "Notes", "Finder"][i]} />
      ))}
      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
        {done ? "Tiled 3 windows" : "Scroll to tile · 3 columns"}
      </span>
    </>
  );
}

// Transit: the tiled windows grow to fill the screen, side by side in one line, then the line
// slides from app to app as you scroll, with the icon strip moving along at the bottom.
const transitApps = [
  { name: "Safari", color: "#6a80e0" },
  { name: "Notes", color: "#e89a64" },
  { name: "Finder", color: "#6fb597" },
];
const full: Win = { x: 1.5, y: 3, w: 97, h: 94, color: "" };
const pitch = 99.5; // one window plus a sliver of wallpaper between them

function TransitScene({ progress }: SceneProps) {
  // 0–30%: each column grows into a full-screen page, side by side. Then two slides, 30–65%
  // and 65–100%, each easing in and holding a moment on the app it lands on.
  const grow = ease(clamp((progress - 0.04) / 0.26));
  const slide = (from: number) => ease(clamp((progress - from) / 0.25));
  const position = slide(0.32) + slide(0.67);
  const current = Math.round(position);
  const wins = transitApps.map((app, i) => {
    const a = tiled[i];
    const b = { ...full, x: full.x + i * pitch };
    const mix = (k: "x" | "y" | "w" | "h") => a[k] + (b[k] - a[k]) * grow;
    return { x: mix("x") - position * pitch * grow, y: mix("y"), w: mix("w"), h: mix("h"), color: app.color };
  });
  const sliding = progress > 0.3 && Math.abs(position - current) > 0.02;
  return (
    <>
      {wins.map((w, i) => (
        <MockWindow key={i} win={w} label={transitApps[i].name} />
      ))}
      {/* Two fingers, while the line is moving. */}
      <span
        className="absolute top-[46%] flex gap-2 transition-opacity duration-200"
        style={{ left: `${58 - (position % 1) * 16}%`, opacity: sliding ? 0.9 : 0 }}
      >
        <span className="h-4 w-4 rounded-full bg-white shadow-md" />
        <span className="h-4 w-4 rounded-full bg-white shadow-md" />
      </span>
      {/* The icon strip. */}
      <div
        className="absolute bottom-[5%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 transition-opacity duration-300"
        style={{ opacity: grow > 0.9 ? 1 : 0 }}
      >
        {transitApps.map((app, i) => (
          <span
            key={app.name}
            className="h-5 w-5 rounded-md transition-all duration-300 sm:h-6 sm:w-6"
            style={{ background: app.color, opacity: i === current ? 1 : 0.5, transform: `scale(${i === current ? 1.15 : 0.9})` }}
          />
        ))}
        <span className="ml-1 text-[11px] font-medium text-white">{transitApps[current].name}</span>
      </div>
      <span
        className="absolute left-1/2 top-[6%] -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white transition-opacity duration-300"
        style={{ opacity: grow > 0.9 ? 1 : 0 }}
      >
        Scroll to swipe · ⌥S
      </span>
    </>
  );
}

function MediaScene({ active }: SceneProps) {
  return (
    <>
      {scattered.slice(0, 2).map((w, i) => (
        <MockWindow key={i} win={w} />
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.55] sm:scale-90">
        <div className="v2-media-shadow rounded-full">
          <MediaRing song={songs[0]} size={300} spinning={active} />
        </div>
      </div>
    </>
  );
}

const sceneViews = { ring: RingScene, tile: TileScene, transit: TransitScene, media: MediaScene };

/**
 * The pinned "Mac screen" section: as you scroll, the scene and the line under it change,
 * and the tabs jump straight to a scene.
 */
export function Stage() {
  const outer = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [local, setLocal] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const at = Math.min(Math.max(-r.top / span, 0), 0.999) * scenes.length;
      setIndex(Math.floor(at));
      setLocal(reduce ? 1 : at - Math.floor(at));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (i: number) => {
    const el = outer.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * (i + 0.5)) / scenes.length, behavior: "smooth" });
  };

  const scene = scenes[index];
  return (
    <section ref={outer} id="tour" style={{ height: `${scenes.length * 90 + 10}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-4">
        <div className="v2-mac relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-[22px] sm:rounded-[28px]">
          <div className="v2-wallpaper absolute inset-0" />
          <div className="absolute inset-x-0 top-0 z-10 flex h-[6%] min-h-4 items-center justify-between bg-white/30 px-3 text-[10px] font-medium text-black/70 backdrop-blur dark:bg-black/30 dark:text-white/75">
            <span className="flex gap-3">
              <span className="font-semibold">Finder</span>
              <span className="hidden sm:inline">File</span>
              <span className="hidden sm:inline">Edit</span>
              <span className="hidden sm:inline">View</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-current" />
              9:41
            </span>
          </div>
          <div className="absolute inset-0 top-[6%]">
            {scenes.map((s, i) => {
              const View = sceneViews[s.id as keyof typeof sceneViews];
              return (
                <div
                  key={s.id}
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
                  aria-hidden={i !== index}
                >
                  <View active={i === index} progress={i === index ? local : i < index ? 1 : 0} />
                </div>
              );
            })}
          </div>
        </div>

        <div key={scene.id} className="v2-swap mt-8 max-w-xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{scene.title}</h2>
          <p className="mt-2 text-muted">{scene.body}</p>
        </div>

        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-card p-1 shadow-sm">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => jump(i)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                i === index ? "bg-soft text-accent" : "text-muted hover:text-fg"
              }`}
            >
              <Icon name={s.icon} size={15} />
              {s.tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
