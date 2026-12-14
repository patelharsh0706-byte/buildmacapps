// One entry per app. Adding an app here adds its card on the home page;
// give it a page under app/<slug>/page.tsx that renders <AppPage app={...} />.

export type AppStatus = "live" | "soon";

export type AppInfo = {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  blurb: string;
  status: AppStatus;
  repo: string | null;
  /** null until a release exists. */
  downloadUrl: string | null;
  /** true while downloadUrl points at a stand-in file, not a real build. */
  placeholderDownload: boolean;
  /** Shown next to the download, e.g. "Orbit-v0.1.dmg · 1.9 MB". */
  downloadLabel?: string;
  requires: string;
  video?: { src: string; poster: string };
  image?: { src: string; alt: string; width: number; height: number };
  bullets: string[];
  features: { title: string; lead: string; body: string }[];
  compare: { task: string; mac: string; app: string }[];
  keys: { keys: string; does: string }[];
  faq: { q: string; a: string }[];
};

export const site = {
  name: "Build Mac Apps",
  domain: "buildmacapps.com",
  github: "https://github.com/patelharsh0706-byte",
};

// DRAFT COPY: every string below is a draft for Harsh to approve or rewrite.
export const apps: AppInfo[] = [
  {
    slug: "orbit",
    name: "Orbit",
    kind: "Radial menu",
    tagline: "Your Mac's controls, one ring away.",
    blurb: "Press ⌥ Space and a ring opens under your pointer: windows, apps, volume, brightness and settings.",
    status: "live",
    repo: "https://github.com/patelharsh0706-byte/Orbit",
    downloadUrl: "/downloads/Orbit-v0.1.dmg",
    placeholderDownload: false,
    downloadLabel: "Orbit-v0.1.dmg · 1.9 MB",
    requires: "macOS 14 or later",
    video: { src: "/media/orbit.mp4", poster: "/media/orbit-poster.jpg" },
    bullets: ["Snap and tile windows", "Switch apps and windows", "Volume, brightness, settings"],
    features: [
      {
        title: "Windows",
        lead: "Snap a window without dragging it.",
        body: "Point at a window in the ring and send it left, right, full or centre. Each open window shows a live thumbnail so you pick the right one.",
      },
      {
        title: "Window Tile",
        lead: "Tile the whole screen in one move.",
        body: "Lay your open windows out in columns or a 2×2 grid and choose which window takes which slot. Untile puts them back. Clean Space hides every other app.",
      },
      {
        title: "Apps",
        lead: "Your most-used apps, already in the ring.",
        body: "Orbit keeps the apps you open most within one click. No Dock hunting.",
      },
      {
        title: "Volume and brightness",
        lead: "Scroll to change them.",
        body: "Point at Volume or Brightness and scroll. No reaching for the function row.",
      },
      {
        title: "Settings",
        lead: "Jump straight to a System Settings pane.",
        body: "Type a few letters to filter. The panes you used last come first.",
      },
    ],
    compare: [
      { task: "Put two windows side by side", mac: "Hover the green button, pick a side, pick the other window", app: "⌥ Space, Windows, pick a layout" },
      { task: "Tile four windows", mac: "Arrange each one by hand", app: "Window Tile, 2×2 grid" },
      { task: "Hide everything except what you're working on", mac: "⌥⌘H, if you remember it", app: "Clean Space" },
      { task: "Open a Settings pane", mac: "Open System Settings, then search", app: "Type its name in the ring" },
      { task: "Change brightness with a mouse", mac: "Control Centre, then drag", app: "Point and scroll" },
    ],
    keys: [
      { keys: "⌥ Space", does: "Open or close the ring" },
      { keys: "Scroll / arrows", does: "Move between items" },
      { keys: "Click / Return", does: "Run the item" },
      { keys: "Esc", does: "Go back" },
    ],
    faq: [
      { q: "Is Orbit really free?", a: "Yes. No price, no trial, no paid tier." },
      { q: "Why do you ask for my email?", a: "So we can tell you when a new version or a new app is out. Nothing else." },
      { q: "Which permissions does it need?", a: "Accessibility, to move windows and change brightness, and Screen Recording, to show window thumbnails. macOS asks for each the first time it is needed." },
      { q: "Can I change the shortcut?", a: "Yes, under Settings… in Orbit's menu bar menu." },
      { q: "Where is the code?", a: "On GitHub. Read it, build it yourself, or send an improvement." },
    ],
  },
  {
    slug: "tidy",
    name: "Tidy",
    kind: "Folder sorter",
    tagline: "A messy folder, sorted in one click.",
    blurb: "Pick any folder. Tidy moves loose files into folders by kind, and Undo puts them all back.",
    status: "soon",
    repo: null,
    downloadUrl: null,
    placeholderDownload: false,
    requires: "macOS 14 or later",
    image: { src: "/media/tidy-panel.png", alt: "Tidy's menu bar panel", width: 680, height: 1368 },
    bullets: ["Sorts any folder you choose", "Never deletes, always undoable", "Lives in the menu bar"],
    features: [
      {
        title: "One click",
        lead: "Organize the folder you picked, and only that folder.",
        body: "The panel always shows which folder will be sorted and how many items are ready. Images, PDFs, installers, archives and the rest each go to their own folder.",
      },
      {
        title: "Safe by design",
        lead: "Files are moved, never deleted.",
        body: "Undo puts the last sort back. Name clashes keep both files. Every move is written to a history file in the folder.",
      },
      {
        title: "Auto-sort",
        lead: "New downloads sort themselves.",
        body: "Switch it on and Tidy sorts new files two minutes after they finish downloading. Files still downloading are left alone.",
      },
      {
        title: "Guard rails",
        lead: "It refuses folders that would break things.",
        body: "System folders, apps, your whole home folder and code projects can't be selected.",
      },
    ],
    compare: [
      { task: "A Downloads folder with 200 loose files", mac: "Sort and group in Finder; moving is up to you", app: "One click, into folders by kind" },
      { task: "Changing your mind", mac: "Drag everything back", app: "Undo" },
      { task: "Keeping it tidy", mac: "Do it again next month", app: "Auto-sort" },
    ],
    keys: [],
    faq: [
      { q: "When is Tidy out?", a: "Soon. Leave your email and we'll tell you the day it is." },
      { q: "Will it delete anything?", a: "No. Tidy only moves files, and Undo puts them back." },
      { q: "Do my files leave my Mac?", a: "No. Tidy has no server and never uploads files or file names." },
    ],
  },
];

export function getApp(slug: string): AppInfo {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`Unknown app: ${slug}`);
  return app;
}
