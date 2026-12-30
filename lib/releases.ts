// Release notes, newest first. To publish a new version, add an entry at the top.
// Each list is optional: leave out "fixed" if nothing was fixed, and so on.

export type Release = {
  app: "orbit";
  version: string;
  /** ISO date the version went out, e.g. "2026-12-14". */
  date: string;
  /** One line that sums up the release. */
  title: string;
  added?: string[];
  improved?: string[];
  fixed?: string[];
};

// DRAFT COPY: Harsh to approve or rewrite.
export const releases: Release[] = [
  {
    app: "orbit",
    version: "0.4",
    date: "2026-12-30",
    title: "Clips: find anything you copied.",
    added: [
      "Clips: Orbit now keeps what you copy, including text, links, pictures and files. Press ⌥V, or open it from the ring or Orbit's menu, then search and click one to paste it. Pasting needs Accessibility permission; without it, a click copies.",
      "Clips is on after you update. It keeps your last 50 copies for 7 days, on your Mac. Pinned clips stay longer, and copies marked as passwords are skipped. Time Machine leaves clips out, so they can't be restored from a backup.",
      "To stop Orbit keeping your copies, open Orbit's menu, click Settings and switch off “Keep what I copy”. This also deletes the copies it kept.",
      "The welcome window has new pages for Focus and Clips. If you're updating, the Clips page opens once by itself. Open the rest any time from Orbit's menu.",
    ],
    improved: [
      "Focus now tells you what to do when there are no windows to pick.",
      "Going through the welcome window again no longer turns off Open at login.",
    ],
  },
  {
    app: "orbit",
    version: "0.3",
    date: "2026-12-22",
    title: "Focus: blur everything but your work.",
    added: [
      "Focus: turn it on from the ring or Orbit's menu, then pick the windows you want. They come forward and stay sharp while everything else blurs.",
      "Layouts: two windows sit side by side. Pick more and choose how they tile, from one big and two stacked to columns, rows or a grid.",
      "Turn Focus off and your windows go back where they were.",
      "Make it yours: Soft, Deep or Dark, with sliders for blur, dim and grain, and a tint.",
      "Sessions: set 25 or 50 minutes, and a ring on Orbit's menu bar icon counts down.",
    ],
    improved: ["Orbit's menu is now a glass panel, with every control in one place."],
  },
  {
    app: "orbit",
    version: "0.2",
    date: "2026-12-18",
    title: "Transit: every window full screen, in one line.",
    added: [
      "Transit: turn it on from the ring or Orbit's menu, and every open window goes full screen, side by side in one line.",
      "Swipe sideways with two fingers, or press ⌥S (⌥⇧S to go back), to slide to the next app. An icon strip at the bottom moves with you.",
      "Lines: keep up to four lines of apps and switch between them from Orbit's menu.",
      "Orbit's menu shows the apps in your line as tiles: click one to jump to it, drag to reorder, or take it out.",
      "Windows you open while Transit is on join the line you're in.",
      "A Transit page in the welcome guide, with short demos of each way to move.",
    ],
  },
  {
    app: "orbit",
    version: "0.1",
    date: "2026-12-14",
    title: "The first release of Orbit.",
    added: [
      "The ring: press ⌥ Space and Orbit opens right under your pointer.",
      "Windows: send any window left, right, full or centre, with a live thumbnail of each one.",
      "Window Tile: lay windows out in columns or a 2×2 grid, choose which goes where, and Untile to put them back.",
      "Clean Space: hide every app except the one you're working in.",
      "Apps: your most-used apps, one click away.",
      "Volume and brightness: point at them and scroll.",
      "Media: play, pause and skip. When Spotify is playing, the album cover tints the ring.",
      "Settings: type a few letters to jump straight to a System Settings pane.",
      "A welcome guide on first launch that walks you through the permissions.",
      "Automatic updates: Orbit checks once a day and installs new versions in one click.",
    ],
    improved: [
      "Settings now shows your Orbit version, a Check for Updates button, and a short How to use guide.",
      "Signed with a Developer ID and notarized by Apple, so it opens without a warning.",
    ],
  },
];
