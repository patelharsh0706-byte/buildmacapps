import { Icon, type IconName } from "./Icons";

// The seven segments of Orbit's ring, in the app's order.
export const segments: { id: string; title: string; icon: IconName }[] = [
  { id: "volume", title: "Volume", icon: "volume" },
  { id: "brightness", title: "Brightness", icon: "brightness" },
  { id: "apps", title: "Apps", icon: "apps" },
  { id: "media", title: "Media", icon: "media" },
  { id: "windows", title: "Windows", icon: "windows" },
  { id: "tile", title: "Window Tile", icon: "tile" },
  { id: "settings", title: "Settings", icon: "settings" },
];

const OUTER = 150;
const INNER = 62;
const step = 360 / segments.length;

function point(angle: number, r: number) {
  const a = ((angle - 90) * Math.PI) / 180;
  return [Math.cos(a) * r, Math.sin(a) * r];
}

function wedge(i: number) {
  const a0 = i * step - step / 2 + 1.2;
  const a1 = i * step + step / 2 - 1.2;
  const [x0, y0] = point(a0, OUTER);
  const [x1, y1] = point(a1, OUTER);
  const [x2, y2] = point(a1, INNER);
  const [x3, y3] = point(a0, INNER);
  return `M${x0} ${y0} A${OUTER} ${OUTER} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${INNER} ${INNER} 0 0 0 ${x3} ${y3}Z`;
}

type RingProps = {
  size?: number;
  selected?: number | null;
  centerTitle?: string;
  centerSub?: string;
  /** A value from 0 to 100 drawn as an arc round the rim (volume, brightness). */
  level?: number | null;
  onHover?: (index: number | null) => void;
  onSelect?: (index: number) => void;
};

/** A drawing of Orbit's ring. Interactive when onHover/onSelect are given. */
export function Ring({ size = 320, selected = null, centerTitle, centerSub, level = null, onHover, onSelect }: RingProps) {
  const interactive = Boolean(onSelect);
  const scale = size / 320;
  return (
    <div className="v2-ring relative select-none" style={{ width: size, height: size }}>
      <div className="absolute rounded-full backdrop-blur-xl" style={{ inset: size * 0.015 }} />
      <svg viewBox="-160 -160 320 320" width={size} height={size} className="absolute inset-0">
        <circle r={OUTER + 6} className="v2-ring-plate" />
        {segments.map((s, i) => (
          <path
            key={s.id}
            d={wedge(i)}
            className={`v2-ring-wedge ${selected === i ? "is-selected" : ""}`}
            style={{ cursor: interactive ? "pointer" : undefined }}
            onPointerEnter={() => onHover?.(i)}
            onPointerLeave={() => onHover?.(null)}
            onClick={() => onSelect?.(i)}
          />
        ))}
        {level !== null && (
          <circle
            r={OUTER + 2}
            className="v2-ring-level"
            pathLength={100}
            strokeDasharray={`${level} 100`}
            transform="rotate(-90)"
          />
        )}
        <circle r={INNER - 6} className="v2-ring-core" />
      </svg>
      {segments.map((s, i) => {
        const [x, y] = point(i * step, (OUTER + INNER) / 2);
        return (
          <div
            key={s.id}
            className={`pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-center ${
              selected === i ? "text-white" : "text-white/80"
            }`}
            style={{ left: size / 2 + x * scale, top: size / 2 + y * scale, fontSize: 10.5 * scale }}
          >
            <Icon name={s.icon} size={22 * scale} />
            <span className="font-medium leading-none whitespace-nowrap">{s.title}</span>
          </div>
        );
      })}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center text-white"
        style={{ width: (INNER - 10) * 2 * scale }}
      >
        <span className="font-semibold leading-tight" style={{ fontSize: 14 * scale }}>
          {centerTitle ?? "Orbit"}
        </span>
        {centerSub && (
          <span className="mt-0.5 leading-tight text-white/60" style={{ fontSize: 9.5 * scale }}>
            {centerSub}
          </span>
        )}
      </div>
    </div>
  );
}
