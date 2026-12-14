import { useId } from "react";
import { Icon, type IconName } from "./Icons";

// DRAFT: made-up songs and artwork for the media ring. Each song carries its own
// colours, the way the app tints the ring from the album art.
export type Song = {
  title: string;
  artist: string;
  /** Dark colour of the record half, taken from the artwork. */
  tint: string;
  /** Light colour of the control slices. */
  paper: string;
  /** Glow behind the hero. */
  glow: string;
  /** Artwork: sky gradient, sun colour, ground colour. */
  art: [string, string, string, string];
};

export const songs: Song[] = [
  { title: "Slow Orbit", artist: "Night Signal", tint: "#45342a", paper: "#ece6e1", glow: "#ff9455", art: ["#ff9a62", "#f5c27d", "#ffe7b0", "#5b3a2c"] },
  { title: "Perihelion", artist: "Night Signal", tint: "#232c48", paper: "#e4e6f0", glow: "#7b8cff", art: ["#29345f", "#7b6cd9", "#f6c1e6", "#151a33"] },
  { title: "Low Tide", artist: "Harbour Lights", tint: "#1f3b33", paper: "#e2ece8", glow: "#3fd4a6", art: ["#0f5c55", "#55c2a8", "#f4f1c9", "#0a2c27"] },
  { title: "Paper Moon", artist: "June Avenue", tint: "#4a2439", paper: "#efe2e8", glow: "#ff6fae", art: ["#7a2a5a", "#e46aa0", "#ffd7e6", "#2e1024"] },
];

const OUTER = 150;
const INNER = 72;

function point(angle: number, r: number) {
  const a = ((angle - 90) * Math.PI) / 180;
  return [Math.cos(a) * r, Math.sin(a) * r];
}

/** A slice of the top half between two angles (0° is straight up, clockwise). */
function slice(a0: number, a1: number) {
  const [x0, y0] = point(a0, OUTER);
  const [x1, y1] = point(a1, OUTER);
  const [x2, y2] = point(a1, INNER);
  const [x3, y3] = point(a0, INNER);
  return `M${x0} ${y0} A${OUTER} ${OUTER} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${INNER} ${INNER} 0 0 0 ${x3} ${y3}Z`;
}

const controls: { id: string; icon: IconName; size: number }[] = [
  { id: "shuffle", icon: "shuffle", size: 26 },
  { id: "prev", icon: "skip", size: 26 },
  { id: "play", icon: "pause", size: 26 },
  { id: "next", icon: "skip", size: 26 },
  { id: "repeat", icon: "repeat", size: 26 },
];

type MediaRingProps = {
  song: Song;
  size?: number;
  spinning?: boolean;
  playing?: boolean;
  shuffle?: boolean;
  repeat?: boolean;
  /** Highlights a control slice, like the pointer resting on it. */
  hot?: string | null;
  onControl?: (id: string) => void;
};

/** Orbit's media ring: five controls over a spinning record, tinted by the song. */
export function MediaRing({ song, size = 300, spinning = true, playing = true, shuffle = true, repeat = false, hot = null, onControl }: MediaRingProps) {
  const id = useId().replace(/:/g, "");
  const scale = size / 320;
  const step = 36;
  return (
    <div className="relative select-none" style={{ width: size, height: size }}>
      <svg viewBox="-160 -160 320 320" width={size} height={size} className="absolute inset-0 overflow-visible">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={song.art[0]} />
            <stop offset="0.65" stopColor={song.art[1]} />
          </linearGradient>
          <path id={`${id}-title`} d="M-124 0 A124 124 0 0 0 124 0" />
          <path id={`${id}-artist`} d="M-100 0 A100 100 0 0 0 100 0" />
          <clipPath id={`${id}-bottom`}>
            <rect x="-160" y="0" width="320" height="160" />
          </clipPath>
          <clipPath id={`${id}-disc`}>
            <circle r="52" />
          </clipPath>
        </defs>

        {/* The record half. */}
        <g clipPath={`url(#${id}-bottom)`}>
          <circle r={OUTER} fill={song.tint} style={{ transition: "fill 600ms ease" }} />
          {[136, 120, 106, 92, 80].map((r) => (
            <circle key={r} r={r} fill="none" stroke="#fff" strokeOpacity="0.07" />
          ))}
        </g>
        <circle r={INNER} fill={song.tint} style={{ transition: "fill 600ms ease" }} />
        <circle r={INNER} fill="#000" fillOpacity="0.25" />

        {/* Control slices across the top half. */}
        {controls.map((c, i) => {
          const a0 = -90 + i * step + 1.4;
          const a1 = -90 + (i + 1) * step - 1.4;
          return (
            <path
              key={c.id}
              d={slice(a0, a1)}
              fill={song.paper}
              className="v2-media-slice"
              style={{
                transition: "fill 600ms ease, filter 160ms ease",
                filter: hot === c.id ? "brightness(0.88)" : undefined,
                cursor: onControl ? "pointer" : undefined,
              }}
              onClick={() => onControl?.(c.id)}
            />
          );
        })}

        {/* Curved title and artist round the bottom. */}
        <text fill="#fff" fillOpacity="0.55" fontSize="11.5" fontWeight="600" textAnchor="middle" letterSpacing="0.3">
          <textPath href={`#${id}-artist`} startOffset="50%">
            {song.artist}
          </textPath>
        </text>
        <text fill="#fff" fontSize="19" fontWeight="700" textAnchor="middle" letterSpacing="0.2">
          <textPath href={`#${id}-title`} startOffset="50%">
            {song.title}
          </textPath>
        </text>

        {/* The disc with the artwork, which turns while playing. */}
        <circle r="60" fill="#0d0d0f" />
        <circle r="57" fill="none" stroke="#fff" strokeOpacity="0.08" />
        <g className={`v2-disc ${spinning && playing ? "is-spinning" : ""}`} clipPath={`url(#${id}-disc)`}>
          <rect x="-52" y="-52" width="104" height="104" fill={`url(#${id}-sky)`} />
          <circle cx="12" cy="4" r="22" fill={song.art[2]} />
          <path d="M-52 18 Q-20 6 4 16 T52 12 V52 H-52Z" fill={song.art[3]} />
          <path d="M-52 30 Q-10 22 20 30 T52 28 V52 H-52Z" fill="#000" fillOpacity="0.35" />
        </g>
        <circle r="4.5" fill="#0d0d0f" />
      </svg>

      {controls.map((c, i) => {
        const [x, y] = point(-90 + (i + 0.5) * step, (OUTER + INNER) / 2 + 2);
        const on = (c.id === "shuffle" && shuffle) || (c.id === "repeat" && repeat);
        const dim = (c.id === "shuffle" && !shuffle) || (c.id === "repeat" && !repeat);
        return (
          <div
            key={c.id}
            className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: size / 2 + x * scale, top: size / 2 + y * scale, color: "#2a221d", opacity: dim ? 0.4 : 1 }}
          >
            {c.id === "play" ? (
              <Icon name={playing ? "pause" : "play"} size={c.size * scale} />
            ) : (
              <Icon name={c.icon} size={c.size * scale} className={c.id === "prev" ? "rotate-180" : undefined} />
            )}
            {on && <span className="mt-1 rounded-full bg-[#e5484d]" style={{ width: 5 * scale, height: 5 * scale }} />}
          </div>
        );
      })}
    </div>
  );
}
