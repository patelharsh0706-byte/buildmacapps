// Small line icons for the v2 sample. 24×24, drawn with currentColor.

type IconProps = { size?: number; className?: string };

function Svg({ size = 20, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export const icons = {
  volume: (p: IconProps) => (
    <Svg {...p}>
      <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />
      <path d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
    </Svg>
  ),
  brightness: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
    </Svg>
  ),
  apps: (p: IconProps) => (
    <Svg {...p}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" />
    </Svg>
  ),
  media: (p: IconProps) => (
    <Svg {...p}>
      <path d="M4 6.5 11 12l-7 5.5z" />
      <path d="M15 6.5v11M19.5 6.5v11" />
    </Svg>
  ),
  focus: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
    </Svg>
  ),
  windows: (p: IconProps) => (
    <Svg {...p}>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="M3.5 9h17" />
    </Svg>
  ),
  tile: (p: IconProps) => (
    <Svg {...p}>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="M9.2 5v14M14.8 5v14" />
    </Svg>
  ),
  settings: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6" />
    </Svg>
  ),
  transit: (p: IconProps) => (
    <Svg {...p}>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="M8 12h8M10 9.5 7.5 12l2.5 2.5M14 9.5l2.5 2.5-2.5 2.5" />
    </Svg>
  ),
  folder: (p: IconProps) => (
    <Svg {...p}>
      <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
    </Svg>
  ),
  play: (p: IconProps) => (
    <Svg {...p}>
      <path d="M7 5.5 18 12 7 18.5z" fill="currentColor" stroke="none" />
    </Svg>
  ),
  pause: (p: IconProps) => (
    <Svg {...p}>
      <path d="M8 5.5v13M16 5.5v13" strokeWidth={3} />
    </Svg>
  ),
  skip: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5.5 6 13 12l-7.5 6z" fill="currentColor" stroke="none" />
      <path d="M17.5 6v12" strokeWidth={2.4} />
    </Svg>
  ),
  shuffle: (p: IconProps) => (
    <Svg {...p}>
      <path d="M3.5 7h3.2c2.6 0 3.9 1.2 5.3 5s2.7 5 5.3 5h3.2M3.5 17h3.2c1.4 0 2.4-.4 3.2-1.3M14.5 8.3C15.3 7.4 16.3 7 17.5 7h3" />
      <path d="m18 4.5 2.5 2.5L18 9.5M18 14.5l2.5 2.5-2.5 2.5" />
    </Svg>
  ),
  repeat: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 11V9.5A3 3 0 0 1 8 6.5h11M19 13v1.5a3 3 0 0 1-3 3H5" />
      <path d="m16.5 4 2.5 2.5L16.5 9M7.5 15 5 17.5 7.5 20" />
    </Svg>
  ),
  search: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="11" cy="11" r="6" />
      <path d="m15.5 15.5 4 4" />
    </Svg>
  ),
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Draw = icons[name];
  return <Draw {...props} />;
}
