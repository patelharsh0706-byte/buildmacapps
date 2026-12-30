"use client";

import { useEffect, useRef } from "react";

/**
 * A video with controls that starts by itself once it reaches the middle of the screen and
 * pauses when it leaves, so it never plays alongside another section.
 * Safari won't start videos on its own in Low Power Mode, but scrolling counts as a user action,
 * so it's tried again then. If the visitor pauses it, it stays paused.
 */
export function AutoVideo({ src, poster, label, className }: { src: string; poster?: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let inView = false;
    let trying = false;
    let paused = false; // by the visitor
    let ours = false; // the next pause event is ours

    const play = () => {
      if (!inView || trying || paused || document.hidden || !v.paused) return;
      trying = true;
      // A refusal is fine: the next scroll tries again, and the controls are there.
      v.play()
        .catch(() => {})
        .finally(() => {
          trying = false;
          if (!inView) stop();
        });
    };
    const stop = () => {
      if (v.paused) return;
      ours = true;
      v.pause();
    };
    // Presses on the video itself belong to its controls.
    const onGesture = (e: Event) => {
      if (e.type === "wheel" || e.target !== v) play();
    };
    const onPause = () => {
      if (!ours && !document.hidden) paused = true;
      ours = false;
    };
    const onPlay = () => {
      paused = false;
    };

    const seen = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) play();
        else stop();
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    seen.observe(v);
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    document.addEventListener("visibilitychange", play);
    const gestures = ["wheel", "touchend", "pointerdown", "keydown"] as const;
    gestures.forEach((g) => window.addEventListener(g, onGesture, { passive: true }));
    return () => {
      seen.disconnect();
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
      document.removeEventListener("visibilitychange", play);
      gestures.forEach((g) => window.removeEventListener(g, onGesture));
    };
  }, []);

  return <video ref={ref} className={className} src={src} poster={poster} aria-label={label} controls muted loop playsInline preload="metadata" />;
}
