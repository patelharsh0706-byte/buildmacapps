"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo, OrbitLogo } from "@/components/Logo";
import { apps, site } from "@/lib/apps";
import { Ring, segments } from "./Ring";

// What clicking a segment does in this web copy. The real app opens fans and pickers.
// DRAFT COPY.
const results: Record<string, string> = {
  apps: "Notes is open",
  windows: "Switched to Safari",
  tile: "Tiled 3 windows",
  settings: "Opened Displays",
};

// The menu bar holds the site's own links; the apps get their own strip underneath.
const menus = [
  { label: "What's new", href: "/changelog" },
  { label: "Privacy", href: "/privacy" },
];

function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" }));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return <span className="hidden tabular-nums sm:inline">{now}</span>;
}

/**
 * A Mac menu bar across the top of the page with a working Orbit menu bar icon.
 * Clicking the icon, or pressing ⌥ Space anywhere, opens the ring.
 */
export function MenuBar() {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState<number | null>(null);
  const [volume, setVolume] = useState(60);
  const [brightness, setBrightness] = useState(75);
  const [playing, setPlaying] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const pointer = useRef({ x: 0, y: 0 });
  const icon = useRef<HTMLButtonElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback((text: string) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const openAt = useCallback((x: number, y: number) => {
    const r = 170;
    setPos({
      x: Math.min(Math.max(x, r), window.innerWidth - r),
      y: Math.min(Math.max(y, r + 34), window.innerHeight - r),
    });
    setHover(null);
    setTried(true);
    setOpen(true);
  }, []);

  const openFromIcon = useCallback(() => {
    const r = icon.current?.getBoundingClientRect();
    if (r) openAt(r.left + r.width / 2, r.bottom + 180);
  }, [openAt]);

  useEffect(() => {
    const move = (e: PointerEvent) => (pointer.current = { x: e.clientX, y: e.clientY });
    const key = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "Space") {
        e.preventDefault();
        if (open) setOpen(false);
        else if (pointer.current.x) openAt(pointer.current.x, pointer.current.y);
        else openFromIcon();
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", key);
    };
  }, [open, openAt, openFromIcon]);

  // While the ring is open the page doesn't scroll; the wheel adjusts volume or brightness.
  useEffect(() => {
    if (!open) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const id = hover === null ? null : segments[hover].id;
      const delta = e.deltaY < 0 ? 4 : -4;
      if (id === "volume") setVolume((v) => Math.min(100, Math.max(0, v + delta)));
      if (id === "brightness") setBrightness((v) => Math.min(100, Math.max(0, v + delta)));
    };
    window.addEventListener("wheel", wheel, { passive: false });
    return () => window.removeEventListener("wheel", wheel);
  }, [open, hover]);

  const id = hover === null ? null : segments[hover].id;
  let title = "Orbit";
  let sub = "Point at a slice";
  let level: number | null = null;
  if (id === "volume") [title, sub, level] = [`${volume}%`, "Scroll to adjust", volume];
  else if (id === "brightness") [title, sub, level] = [`${brightness}%`, "Scroll to adjust", brightness];
  else if (id === "media") [title, sub] = ["Slow Orbit", playing ? "Click to pause" : "Click to play"];
  else if (hover !== null) [title, sub] = [segments[hover].title, "Click to try it"];

  const select = (i: number) => {
    const s = segments[i].id;
    if (s === "volume") return say(`Volume ${volume}%`);
    if (s === "brightness") return say(`Brightness ${brightness}%`);
    if (s === "media") {
      setPlaying((p) => !p);
      return say(playing ? "Paused" : "Playing Slow Orbit");
    }
    say(results[s]);
    setOpen(false);
  };

  return (
    <>
      <div className="v2-menubar fixed inset-x-0 top-0 z-40 flex h-12 items-center justify-between px-4 text-[15px] sm:px-6">
        <nav className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight">
            <Logo size={26} />
            {site.name}
          </Link>
          {menus.map((m) => (
            <Link key={m.label} href={m.href} className="v2-menu hidden rounded px-2 py-1 sm:inline">
              {m.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-4">
          {toast && <span className="v2-swap hidden font-medium sm:inline">{toast}</span>}
          <button
            ref={icon}
            type="button"
            onClick={() => (open ? setOpen(false) : openFromIcon())}
            className={`relative flex h-8 items-center rounded-md px-2 ${open ? "bg-fg/15" : "hover:bg-fg/10"}`}
            aria-label="Open the live Orbit ring"
          >
            <span className="overflow-hidden rounded-[5px]">
              <OrbitLogo size={22} />
            </span>
            {!tried && (
              <span className="v2-hint pointer-events-none absolute right-0 top-[calc(100%+10px)] whitespace-nowrap rounded-full bg-[#ff9455] px-3.5 py-1.5 text-xs font-semibold text-[#2b1206] shadow-lg">
                <span className="hidden sm:inline">Orbit lives here · click it, or press ⌥ Space</span>
                <span className="sm:hidden">Tap to try Orbit</span>
              </span>
            )}
          </button>
          <Link href="/orbit" className="rounded-full bg-fg px-4 py-1.5 text-sm font-semibold text-bg">
            Get Orbit
          </Link>
          <Clock />
        </div>
      </div>

      {/* Second row: the apps, apart from the site links. Scrolls away with the page. */}
      <div className="border-b border-line/70">
        <nav className="flex items-center gap-5 overflow-x-auto whitespace-nowrap px-3 py-2 text-[13px] sm:px-4" aria-label="Our apps">
          <span className="text-muted">Our apps</span>
          {apps.map((a) => (
            <Link key={a.slug} href={`/${a.slug}`} className="group inline-flex items-center gap-1.5">
              <span className="font-semibold">{a.name}</span>
              <span className="text-muted transition-colors group-hover:text-fg">
                {a.kind}
                {a.status === "soon" && " · soon"} ↗
              </span>
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <div className="fixed inset-0 z-50" onClick={() => setOpen(false)}>
          <div className="v2-ring-pop absolute" style={{ left: pos.x, top: pos.y }} onClick={(e) => e.stopPropagation()}>
            <Ring size={320} selected={hover} centerTitle={title} centerSub={sub} level={level} onHover={setHover} onSelect={select} />
          </div>
        </div>
      )}
    </>
  );
}
