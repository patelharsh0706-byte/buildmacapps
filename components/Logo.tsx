import { useId } from "react";

const tiles = [
  { x: 25, y: 25 },
  { x: 65, y: 25 },
  { x: 25, y: 65 },
];

/**
 * The Build Mac Apps mark: an app icon whose tiles get built one by one.
 * `animated` loops the build forever (CSS in globals.css); otherwise it is still.
 */
export function Logo({ size = 28, animated = false }: { size?: number; animated?: boolean }) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Build Mac Apps"
      className={animated ? "logo logo-animated" : "logo"}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f88ff" />
          <stop offset="1" stopColor="#4338ca" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill={`url(#${id}-bg)`} />
      <rect x="4" y="4" width="112" height="56" rx="28" fill={`url(#${id}-shine)`} />
      {tiles.map((t, i) => (
        <rect
          key={i}
          className="logo-tile"
          style={{ animationDelay: `${i * 0.3}s` }}
          x={t.x}
          y={t.y}
          width="30"
          height="30"
          rx="9"
          fill="#fff"
          fillOpacity={0.95 - i * 0.12}
        />
      ))}
      {/* The fourth slot: the app that gets built next. */}
      <g className="logo-tile logo-plus" style={{ animationDelay: "0.9s" }}>
        <rect x="65" y="65" width="30" height="30" rx="9" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="5 5" />
        <path d="M80 73v14M73 80h14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

type AppLogoProps = { size?: number; animated?: boolean };

/** The rounded tile every app mark sits on. */
function Tile({
  label,
  from,
  to,
  size,
  animated,
  children,
}: AppLogoProps & { label: string; from: string; to: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={label}
      className={animated ? "logo logo-animated" : "logo"}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill={`url(#${id}-bg)`} />
      {children}
    </svg>
  );
}

/** Orbit: a ring of six segments; the selection steps round it. */
export function OrbitLogo({ size = 28, animated = false }: AppLogoProps) {
  return (
    <Tile label="Orbit" from="#ffb37a" to="#e8590c" size={size} animated={animated}>
      <circle cx="60" cy="60" r="30" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="10" strokeDasharray="25.4 6.02" />
      <circle className="orbit-spin" cx="60" cy="60" r="30" fill="none" stroke="#fff" strokeWidth="12" strokeDasharray="25.4 163.1" />
      <circle className="orbit-core" cx="60" cy="60" r="9" fill="#fff" />
    </Tile>
  );
}

const rows = [
  { y: 31, from: "translate(8px, -3px) rotate(14deg)" },
  { y: 53, from: "translate(-10px, 3px) rotate(-20deg)" },
  { y: 75, from: "translate(9px, 4px) rotate(24deg)" },
];

/** Tidy: three loose files slide into a neat stack, then scatter again. */
export function TidyLogo({ size = 28, animated = false }: AppLogoProps) {
  return (
    <Tile label="Tidy" from="#5fe0b5" to="#0b8a6a" size={size} animated={animated}>
      {rows.map((row, i) => (
        <rect
          key={row.y}
          className="tidy-row"
          style={{ "--from": row.from, animationDelay: `${i * 0.12}s` } as React.CSSProperties}
          x="30"
          y={row.y}
          width="60"
          height="14"
          rx="7"
          fill="#fff"
          fillOpacity={0.95 - i * 0.15}
        />
      ))}
    </Tile>
  );
}

export function AppLogo({ slug, ...props }: AppLogoProps & { slug: string }) {
  if (slug === "orbit") return <OrbitLogo {...props} />;
  if (slug === "tidy") return <TidyLogo {...props} />;
  return <Logo {...props} />;
}
