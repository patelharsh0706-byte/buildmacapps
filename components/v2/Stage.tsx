"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icons";

// DRAFT COPY: one scene per tab.
const scenes: { id: string; tab: string; icon: IconName; title: string; body: string }[] = [
  { id: "ring", tab: "Orbit", icon: "apps", title: "Everything, one ring away.", body: "Press ⌥ Space. Volume, apps, windows and settings open under your pointer." },
  { id: "tile", tab: "Window Tile", icon: "tile", title: "Tile the screen in one move.", body: "Columns or a grid. Pick which window goes where, and Untile puts it all back." },
  { id: "transit", tab: "Transit", icon: "transit", title: "Every window full screen, in one line.", body: "Swipe with two fingers or press ⌥S to slide from one app to the next." },
  { id: "media", tab: "Media", icon: "media", title: "Your music, without switching apps.", body: "Play, pause and skip Spotify or Music straight from the ring." },
  { id: "focus", tab: "Focus", icon: "focus", title: "Blur everything but your work.", body: "Turn on Focus and the windows you pick stay sharp while the rest softens." },
];

// How fast the clips play when the browser won't start videos by itself, the only sign a page
// gets of Low Power Mode. Everyone else sees them at normal speed.
const LOW_POWER_SPEED = 1.5;

/** Only what crosses the middle of the screen plays, so two sections never play at once. */
const inMiddle = (r: DOMRect) => r.top < window.innerHeight / 2 && r.bottom > window.innerHeight / 2;

/**
 * The pinned "Mac screen" section: as you scroll, the scene and the line under it change,
 * and the tabs jump straight to a scene. Each scene is a real screen recording of Orbit
 * (public/media/tour-<id>.mp4) that plays only while it's showing.
 */
export function Stage() {
  const outer = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  // True when the tour is on screen or about to be, so its first clip is ready in time.
  const [near, setNear] = useState(false);
  // True when the browser won't start videos by itself (Safari in Low Power Mode). Scrolling
  // counts as a user action, so the video is tried again then. Until it starts, the scene shows
  // an animated image, public/media/tour-<id>.webp. Safari draws those at 30 fps at most in that
  // mode, so the video always takes over when it can.
  const [blocked, setBlocked] = useState(false);
  const [playing, setPlaying] = useState(-1);
  // True when the visitor asked for less motion. The play button shows until they start it.
  const [needsTap, setNeedsTap] = useState(false);
  const started = useRef(false);
  const current = useRef(0);

  // Loading a clip resets its speed to the default, so set both.
  const speedUp = () =>
    videos.current.forEach((v) => {
      if (v) v.defaultPlaybackRate = v.playbackRate = LOW_POWER_SPEED;
    });

  // Ask once, before the visitor does anything: after a scroll the browser may say yes even in
  // Low Power Mode, and we'd never know.
  useEffect(() => {
    const v = videos.current[0];
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().then(
      () => {
        const r = outer.current?.getBoundingClientRect();
        if (!r || !inMiddle(r)) v.pause();
      },
      (e: DOMException) => {
        if (e.name === "NotAllowedError") speedUp();
      },
    );
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const at = Math.min(Math.max(-r.top / span, 0), 0.999) * scenes.length;
      setIndex(Math.floor(at));
      setVisible(inMiddle(r));
      setNear(r.top < window.innerHeight * 2.5 && r.bottom > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    current.current = index;
    videos.current.forEach((v, i) => {
      if (i !== index || !visible) v?.pause();
    });
    const v = videos.current[index];
    if (!v || !visible) return;
    if (!started.current && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNeedsTap(true);
      return;
    }
    if (v.currentTime > 0) v.currentTime = 0;
    let fallback: ReturnType<typeof setTimeout> | undefined;
    let trying = false;
    const play = () => {
      if (trying || !v.paused) return;
      trying = true;
      v.play().then(
        () => {
          trying = false;
          clearTimeout(fallback);
          setBlocked(false);
        },
        (e: DOMException) => {
          trying = false;
          // AbortError only means the scene changed before it started. The short wait lets a
          // scroll start the video before the image is fetched.
          if (e.name !== "NotAllowedError") return;
          speedUp();
          fallback ??= setTimeout(() => setBlocked(true), 300);
        },
      );
    };
    play();
    const gestures = ["wheel", "touchend", "pointerdown", "keydown"] as const;
    gestures.forEach((g) => window.addEventListener(g, play, { passive: true }));
    return () => {
      clearTimeout(fallback);
      gestures.forEach((g) => window.removeEventListener(g, play));
    };
  }, [index, visible]);

  // Runs inside a click. Starting every clip here lets Safari play the others later without
  // another click; the ones that aren't showing stop again at once.
  const start = () => {
    started.current = true;
    setNeedsTap(false);
    videos.current.forEach((v, i) => {
      v?.play().then(
        () => {
          if (i !== current.current) v.pause();
        },
        () => {},
      );
    });
  };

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
          {scenes.map((s, i) => (
            <div
              key={s.id}
              className="absolute inset-0 transition-opacity duration-500"
              style={{ opacity: i === index ? 1 : 0 }}
              aria-hidden={i !== index}
            >
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={`/media/tour-${s.id}.mp4`}
                poster={`/media/tour-${s.id}.jpg`}
                aria-label={`Screen recording of ${s.tab}`}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                loop
                playsInline
                // Only this clip and the next: loading all of them at once can use up the browser's
                // connections and leave the one on screen stuck.
                onPlaying={() => setPlaying(i)}
                onPause={() => setPlaying((p) => (p === i ? -1 : p))}
                preload={near && (i === index || i === index + 1) ? "auto" : "none"}
              />
              {blocked && visible && i === index && playing !== i && (
                // eslint-disable-next-line @next/next/no-img-element -- next/image would drop the animation
                <img src={`/media/tour-${s.id}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" />
              )}
            </div>
          ))}
          {needsTap && (
            <button type="button" onClick={start} aria-label="Play the screen recordings" className="absolute inset-0 flex items-center justify-center bg-black/15">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-black/75 text-white shadow-xl">
                <Icon name="play" size={34} />
              </span>
            </button>
          )}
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
              onClick={() => {
                if (needsTap) start();
                jump(i);
              }}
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
