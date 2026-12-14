"use client";

import { useEffect, useState } from "react";
import { MediaRing, songs } from "./MediaRing";

const SIZE = 300;

/**
 * Three media rings in a row. The centre one plays: its record turns and the page's
 * glow takes its colours. Every few seconds the next song slides into the centre.
 * Its controls work; clicking a side ring brings that song to the centre.
 */
export function MusicCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [shuffle, setShuffle] = useState(true);
  const [repeat, setRepeat] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (!playing || paused || reduce || repeat) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % songs.length), 5200);
    return () => clearInterval(t);
  }, [playing, paused, reduce, repeat]);

  const n = songs.length;
  const go = (d: number) => setIndex((i) => (i + d + n) % n);
  const control = (id: string) => {
    if (id === "play") setPlaying((p) => !p);
    if (id === "next") go(1);
    if (id === "prev") go(-1);
    if (id === "shuffle") setShuffle((s) => !s);
    if (id === "repeat") setRepeat((r) => !r);
  };

  return (
    <>
      {/* The hero's glow follows the song in the centre. */}
      {songs.map((s, k) => (
        <div
          key={s.title}
          aria-hidden
          className="v2-vibe pointer-events-none absolute inset-0 -z-10 transition-opacity duration-[1200ms]"
          style={{ opacity: k === index ? 1 : 0, "--vibe": s.glow, "--vibe2": s.art[1] } as React.CSSProperties}
        />
      ))}

      <div
        className="relative mx-auto h-[240px] w-full max-w-3xl sm:h-[300px]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        aria-label={`Now playing: ${songs[index].title} by ${songs[index].artist}`}
        role="group"
      >
        {songs.map((song, k) => {
          let offset = (k - index + n) % n;
          if (offset === n - 1) offset = -1;
          const visible = Math.abs(offset) <= 1;
          const centre = offset === 0;
          return (
            <div
              key={song.title}
              className="absolute left-1/2 top-0 origin-top transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{
                transform: `translateX(calc(-50% + ${offset * 70}%)) scale(${centre ? 1 : visible ? 0.62 : 0.4})`,
                opacity: centre ? 1 : visible ? 0.5 : 0,
                filter: centre ? "none" : "saturate(0.7)",
                zIndex: centre ? 2 : 1,
                pointerEvents: visible ? "auto" : "none",
              }}
              onClick={centre ? undefined : () => setIndex(k)}
            >
              <div className="v2-media-scale" style={{ cursor: centre ? undefined : "pointer" }}>
                <div className="v2-media-shadow rounded-full">
                  <MediaRing
                    song={song}
                    size={SIZE}
                    spinning={centre && !reduce}
                    playing={centre ? playing : false}
                    shuffle={shuffle}
                    repeat={repeat}
                    onControl={centre ? control : undefined}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
