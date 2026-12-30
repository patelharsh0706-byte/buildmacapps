"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon, type IconName } from "@/components/v2/Icons";
import "./orbit-compare.css";

// Three everyday jobs, each done twice on the same drawn desktop: the usual way and with Orbit.
// Both sides share one beat, one move per beat, so whichever needs fewer moves is done first.
// The desktop is 1000 × 640 units (--u in the CSS). Orbit's steps follow the app (v0.4).

type Box = [x: number, y: number, w: number, h: number];
type Id = "mail" | "messages" | "safari" | "calendar" | "notes";

const order: Id[] = ["mail", "messages", "safari", "calendar", "notes"];
const mess: Record<Id, Box> = {
  mail: [430, 62, 480, 330],
  messages: [40, 340, 300, 262],
  safari: [70, 50, 480, 350],
  calendar: [570, 290, 390, 312],
  notes: [262, 220, 390, 320],
};
const thirds: Partial<Record<Id, Box>> = { safari: [12, 38, 317, 590], notes: [341, 38, 317, 590], calendar: [670, 38, 317, 590] };

type Pill = { text: string; on?: boolean };
type Step = {
  /** What's being done, in a word or two. Counted as a move when set. */
  does?: string;
  key?: boolean;
  cursor?: [number, number];
  boxes?: Partial<Record<Id, Box>>;
  front?: Id;
  sharp?: Id;
  ring?: number | null;
  fan?: Pill[];
  picker?: Id | null;
  clips?: number | null;
  selected?: boolean;
  pasted?: boolean;
  pings?: number;
};

const slices: { title: string; icon: IconName | "clips" }[] = [
  { title: "Volume", icon: "volume" },
  { title: "Brightness", icon: "brightness" },
  { title: "Apps", icon: "apps" },
  { title: "Media", icon: "media" },
  { title: "Windows", icon: "windows" },
  { title: "Window Tile", icon: "tile" },
  { title: "Transit", icon: "transit" },
  { title: "Focus", icon: "focus" },
  { title: "Clips", icon: "clips" },
  { title: "Settings", icon: "settings" },
];
const TILE = 5;
const FOCUS = 7;
const RING = { x: 500, y: 320, r: 170 };
const polar = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  // Rounded so the server and the browser print the same number.
  return [+(Math.cos(a) * r).toFixed(2), +(Math.sin(a) * r).toFixed(2)];
};
const aim = (i: number): [number, number] => {
  const [x, y] = polar(i * 36, 120);
  return [RING.x + x, RING.y + y];
};

const s = thirds.safari!;
const n = thirds.notes!;
const c = thirds.calendar!;

type Side = { steps: Step[]; label: string };
type Job = { title: string; count: boolean; mac: Side; orbit: Side };

// DRAFT COPY.
const jobs: Job[] = [
  {
    title: "Line up three windows",
    count: true,
    mac: {
      label: "On a Mac today: each of three windows is dragged into place, then resized by hand. Six moves.",
      steps: [
        { cursor: [300, 70] },
        { does: "Drag", front: "safari", cursor: [240, 56], boxes: { safari: [s[0], s[1], 480, 350] } },
        { does: "Resize", cursor: [329, 628], boxes: { safari: s } },
        { does: "Drag", front: "notes", cursor: [530, 56], boxes: { safari: s, notes: [n[0], n[1], 390, 320] } },
        { does: "Resize", cursor: [658, 628], boxes: { safari: s, notes: n } },
        { does: "Drag", front: "calendar", cursor: [860, 56], boxes: { safari: s, notes: n, calendar: [c[0], c[1], 390, 312] } },
        { does: "Resize", cursor: [985, 626], boxes: thirds },
      ],
    },
    orbit: {
      label: "With Orbit: open the ring, choose Window Tile, choose three columns, and all three windows line up. Four moves.",
      steps: [
        { cursor: [RING.x, RING.y] },
        { does: "⌥ Space", key: true, cursor: [RING.x, RING.y], ring: null },
        { does: "Window Tile", cursor: aim(TILE), ring: TILE, fan: [{ text: "2 columns" }, { text: "3 columns" }, { text: "4 columns" }, { text: "2×2 grid" }] },
        { does: "3 columns", cursor: [760, 290], ring: TILE, fan: [{ text: "2 columns" }, { text: "3 columns", on: true }, { text: "4 columns" }, { text: "2×2 grid" }] },
        { does: "Tile now", cursor: [760, 290], boxes: thirds },
      ],
    },
  },
  {
    title: "Quiet everything else",
    count: false,
    mac: {
      label: "On a Mac today: you're writing a note while messages, mail and other windows stay sharp around it.",
      steps: [{ cursor: [440, 420] }, { cursor: [440, 420], pings: 1 }, { cursor: [240, 440], pings: 1 }, { cursor: [240, 470], pings: 2 }, { cursor: [240, 500], pings: 3 }],
    },
    orbit: {
      // Focus blurs windows; it doesn't stop messages, so they still arrive here.
      label: "With Orbit: open the ring, choose Focus, pick Notes, and every other window blurs. Messages still arrive, out of focus.",
      steps: [
        { cursor: [RING.x, RING.y] },
        { does: "⌥ Space", key: true, cursor: [RING.x, RING.y], ring: null, pings: 1 },
        { does: "Focus", cursor: aim(FOCUS), ring: FOCUS, pings: 1 },
        { does: "Pick Notes", cursor: [812, 214], picker: "notes", sharp: "notes", pings: 2 },
        { cursor: [440, 420], sharp: "notes", pings: 3 },
      ],
    },
  },
  {
    title: "Paste something you copied earlier",
    count: true,
    mac: {
      label: "On a Mac today: go back to the web page, select the code, copy it again, return to Notes and paste. Five moves.",
      steps: [
        { cursor: [440, 440] },
        { does: "Go back", cursor: [160, 130], front: "safari" },
        { does: "Select", cursor: [330, 212], front: "safari", selected: true },
        { does: "⌘ C", key: true, cursor: [330, 212], front: "safari", selected: true },
        { does: "Return", cursor: [560, 470], front: "notes" },
        { does: "⌘ V", key: true, cursor: [560, 470], front: "notes", pasted: true },
      ],
    },
    orbit: {
      label: "With Orbit: open Clips, click the code you copied earlier, and it's pasted into Notes. Two moves.",
      steps: [
        { cursor: [440, 440] },
        { does: "⌥ V", key: true, cursor: [440, 440], clips: null },
        { does: "Click", cursor: [790, 338], clips: 2, pasted: true },
        { cursor: [790, 338], pasted: true },
      ],
    },
  },
];

const u = (v: number) => `calc(var(--u) * ${v})`;
const place = ([left, top, width, height]: Box) => ({ left: u(left), top: u(top), width: u(width), height: u(height) });
const names: Record<Id, string> = { mail: "Mail", messages: "Messages", safari: "Safari", calendar: "Calendar", notes: "Notes" };

function Body({ id, step }: { id: Id; step: Step }) {
  if (id === "safari")
    return (
      <>
        <i className="oc-photo" />
        <p className="oc-code"><span className="oc-wide">Booking </span><span className="oc-cap">code </span><b data-on={step.selected || undefined}>QX7-42K</b></p>
        <i className="oc-line" /><i className="oc-line w70" /><i className="oc-line w85" />
      </>
    );
  if (id === "notes")
    return (
      <>
        <p className="oc-h">Trip to Lisbon</p>
        <i className="oc-line w85" /><i className="oc-line w70" />
        <p className="oc-code">Booking: {step.pasted ? <b className="oc-new">QX7-42K</b> : <span className="oc-caret" />}</p>
      </>
    );
  if (id === "messages")
    return (
      <div className="oc-chat">
        <i className="w70" /><i className="me w45" />
        {Array.from({ length: step.pings ?? 0 }, (_, i) => <i key={i} className="new w70" />)}
      </div>
    );
  if (id === "calendar") return <div className="oc-cal">{Array.from({ length: 28 }, (_, i) => <i key={i} data-on={i === 9 || i === 10 || undefined} />)}</div>;
  return <>{[85, 70, 85, 45, 70].map((w, i) => <div key={i} className="oc-mail"><i /><i className={`oc-line w${w}`} /></div>)}</>;
}

/** The site's icons, plus a clipboard, and a gear that doesn't look like Brightness. */
function SliceIcon({ name }: { name: IconName | "clips" }) {
  if (name !== "clips" && name !== "settings") return <Icon name={name} size={26} />;
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      {name === "clips" ? (
        <path d="M9 5H6.5v15h11V5H15M9 3.5h6v3H9zM9.5 11h5M9.5 15h5" />
      ) : (
        <>
          <circle cx="12" cy="12" r="5" strokeWidth="3.6" />
          <circle cx="12" cy="12" r="8.4" strokeWidth="3.4" strokeDasharray="3.3 3.297" strokeLinecap="butt" />
        </>
      )}
    </svg>
  );
}

function Ring({ sel }: { sel: number | null }) {
  const wedge = (i: number) => {
    const p = [polar(i * 36 - 17.4, 150), polar(i * 36 + 17.4, 150), polar(i * 36 + 17.4, 64), polar(i * 36 - 17.4, 64)].map((q) => q.join(" "));
    return `M${p[0]}A150 150 0 0 1 ${p[1]}L${p[2]}A64 64 0 0 0 ${p[3]}Z`;
  };
  return (
    <svg className="oc-ring" viewBox="-150 -150 300 300" style={place([RING.x - RING.r, RING.y - RING.r, RING.r * 2, RING.r * 2])}>
      <circle r="150" fill="#2b2b2f" />
      {slices.map((x, i) => {
        const [px, py] = polar(i * 36, 109);
        return (
          <g key={x.title} color="#fff">
            <path className="oc-wedge" d={wedge(i)} data-on={sel === i || undefined} />
            <g transform={`translate(${px - 13} ${py - 13})`}><SliceIcon name={x.icon} /></g>
          </g>
        );
      })}
      <circle r="60" fill="#1a1a1d" />
      <text y="6" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="600">{sel === null ? "Orbit" : slices[sel].title}</text>
    </svg>
  );
}

const clipList = ["Dinner, 7:30 pm", "lisbon-map.pdf", "QX7-42K"];

function Desk({ step }: { step: Step }) {
  return (
    <div className="oc-scene">
      <div className="oc-menubar"><i /><i /><i /></div>
      {order.map((id, i) => (
        <div
          key={id}
          className={`oc-win oc-${id}`}
          data-blur={(step.sharp && step.sharp !== id) || undefined}
          style={{ ...place(step.boxes?.[id] ?? mess[id]), zIndex: (step.front ?? "notes") === id ? 9 : i + 1 }}
        >
          <div className="oc-bar"><i /><i /><i /><b>{names[id]}</b></div>
          <div className="oc-body"><Body id={id} step={step} /></div>
        </div>
      ))}
      {step.ring !== undefined && <Ring sel={step.ring} />}
      {step.fan && <div className="oc-fan">{step.fan.map((f) => <span key={f.text} data-on={f.on || undefined}>{f.text}</span>)}</div>}
      {step.picker !== undefined && (
        <div className="oc-panel">
          <b>Focus</b>
          <div className="oc-picks">
            {(["safari", "notes", "mail", "messages", "calendar"] as Id[]).map((id) => (
              <span key={id} data-on={step.picker === id || undefined}><i className={`oc-${id}`} />{names[id]}</span>
            ))}
          </div>
        </div>
      )}
      {step.clips !== undefined && (
        <div className="oc-panel oc-clips">
          <b>Clips</b>
          <p className="oc-search">Search</p>
          {clipList.map((t, i) => <p key={t} data-on={step.clips === i || undefined}>{t}</p>)}
        </div>
      )}
      {step.cursor && (
        <svg className="oc-cursor" viewBox="0 0 24 24" style={{ transform: `translate(${u(step.cursor[0])}, ${u(step.cursor[1])})` }}>
          <path d="M3 2v17.5l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.2z" fill="#111" stroke="#fff" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

function Panel({ side, name, beat, count }: { side: Side; name: "Mac today" | "Orbit"; beat: number; count: boolean }) {
  const at = Math.min(beat, side.steps.length - 1);
  const step = side.steps[at];
  const total = side.steps.filter((x) => x.does).length;
  const made = side.steps.slice(0, at + 1).filter((x) => x.does).length;
  const orbit = name === "Orbit";
  return (
    <figure className={`oc-side ${orbit ? "is-orbit" : ""}`}>
      <div className="oc-frame" role="img" aria-label={side.label}>
        <Desk step={step} />
        {step.does && beat < side.steps.length && <span key={at} className="oc-does" data-key={step.key || undefined}>{step.does}</span>}
      </div>
      <figcaption>
        <b>{name}</b>
        {count && (
          <span className="oc-moves">
            <span aria-hidden>{Array.from({ length: total }, (_, i) => <i key={i} data-on={i < made || undefined} />)}</span>
            {total} moves
          </span>
        )}
      </figcaption>
    </figure>
  );
}

const REDUCE = "(prefers-reduced-motion: reduce)";
const useReduced = () =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(REDUCE);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );

function Row({ job, playing }: { job: Job; playing: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [beat, setBeat] = useState(0);
  const last = Math.max(job.mac.steps.length, job.orbit.steps.length);

  useEffect(() => {
    // Watches only the line across the middle of the screen. Rows never overlap, so at most one is
    // on it: that one plays from its first step and the rest hold still.
    const io = new IntersectionObserver(
      (entries) => {
        const now = entries[entries.length - 1].isIntersecting;
        setSeen(now);
        if (now) setBeat(0);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !seen) return;
    // Rests on the result before starting again.
    const t = setTimeout(() => setBeat((b) => (b >= last ? 0 : b + 1)), beat >= last ? 2400 : 950);
    return () => clearTimeout(t);
  }, [beat, last, playing, seen]);

  return (
    <div ref={box} data-playing={(playing && seen) || undefined}>
      <h3 className="text-lg font-semibold sm:text-xl">{job.title}</h3>
      <div className="oc-pair">
        <Panel side={job.mac} name="Mac today" beat={playing ? beat : last} count={job.count} />
        <Panel side={job.orbit} name="Orbit" beat={playing ? beat : last} count={job.count} />
      </div>
    </div>
  );
}

/** The "Mac today, or with Orbit?" section. With Reduce Motion on it shows how each job ends. */
export function OrbitCompare() {
  const reduced = useReduced();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  return (
    <div className="oc">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your Mac today, or with Orbit?</h2>
        <button type="button" onClick={() => setChoice(!playing)} className="shrink-0 cursor-pointer rounded-full border border-line bg-card px-4 py-2 text-sm font-medium">
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="mt-8 space-y-14">{jobs.map((j) => <Row key={j.title} job={j} playing={playing} />)}</div>
    </div>
  );
}
