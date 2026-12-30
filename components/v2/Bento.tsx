"use client";

import { useEffect, useRef, useState } from "react";

/** `ms` is how long the clip runs, so the next card in the row knows when to start. */
export type BentoCard = { title: string; body: string; clip: string; ms: number };

const files = new Map<string, Promise<Blob>>();
/** Downloads a clip once and keeps it. A failed download is tried again next time. */
function load(clip: string) {
  let file = files.get(clip);
  if (!file) {
    file = fetch(`/media/feature-${clip}.webp`).then((r) => {
      if (!r.ok) throw new Error(`${r.status}`);
      return r.blob();
    });
    file.catch(() => files.delete(clip));
    files.set(clip, file);
  }
  return file;
}

/**
 * The feature cards. One clip plays at a time: the card in the middle of the screen or, where
 * cards sit side by side, that row's cards one after another. The rest show a still picture.
 * With Reduce Motion on nothing plays.
 */
export function Bento({ cards }: { cards: BentoCard[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // The cards crossing the middle of the screen, left to right, and whose turn it is.
  const [row, setRow] = useState<number[]>([]);
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState<{ card: number; url: string } | null>(null);
  const active = row.length ? row[turn % row.length] : -1;

  useEffect(() => {
    if (!grid.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...grid.current.children];
    const inMiddle = new Set<number>();
    const middle = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = items.indexOf(e.target);
          if (e.isIntersecting) inMiddle.add(i);
          else inMiddle.delete(i);
        }
        setRow([...inMiddle].sort((a, b) => a - b));
        setTurn(0);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    // Fetches a clip shortly before its card gets there, without playing it.
    const soon = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          soon.unobserve(e.target);
          load(cards[items.indexOf(e.target)].clip).catch(() => {});
        }
      },
      { rootMargin: "100% 0px" },
    );
    items.forEach((el) => {
      middle.observe(el);
      soon.observe(el);
    });
    return () => {
      middle.disconnect();
      soon.disconnect();
    };
  }, [cards]);

  // Browsers carry on an animated image from where it was if it's shown again. A new address for
  // the same file makes it start from the beginning every time.
  useEffect(() => {
    if (active < 0) return;
    let gone = false;
    let url = "";
    load(cards[active].clip).then(
      (file) => {
        if (gone) return;
        url = URL.createObjectURL(file);
        setPlaying({ card: active, url });
      },
      () => {},
    );
    return () => {
      gone = true;
      clearTimeout(timer.current);
      setPlaying(null);
      if (url) URL.revokeObjectURL(url);
    };
  }, [active, cards]);

  return (
    <div ref={grid} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((b, i) => (
        <div key={b.title} className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-card shadow-sm">
          <div className="relative aspect-[1040/680] border-b border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/media/feature-${b.clip}-still.webp`}
              alt={`${b.title} in Orbit`}
              width={1040}
              height={680}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full"
            />
            {playing?.card === i && (
              // The still stays underneath, so nothing flashes while this loads.
              // eslint-disable-next-line @next/next/no-img-element -- next/image would drop the animation
              <img
                src={playing.url}
                data-clip={b.clip}
                alt=""
                className="absolute inset-0 h-full w-full"
                onLoad={() => {
                  if (row.length > 1) timer.current = setTimeout(() => setTurn((t) => t + 1), b.ms);
                }}
              />
            )}
          </div>
          <div className="p-5">
            <h3 className="font-semibold">{b.title}</h3>
            <p className="mt-1 text-sm text-muted">{b.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
