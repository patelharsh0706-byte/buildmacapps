import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Chrome";
import { Logo, OrbitLogo, TidyLogo } from "@/components/Logo";
import { Icon, type IconName } from "@/components/v2/Icons";
import { AppStack } from "@/components/v2/AppStack";
import { MenuBar } from "@/components/v2/MenuBar";
import { Stage } from "@/components/v2/Stage";
import { MusicCarousel } from "@/components/v2/MusicCarousel";
import { Counters } from "@/components/v2/Counters";
import { getApp, site } from "@/lib/apps";
import "./home.css";

// The home page. Every new line of copy here is a DRAFT.

export const metadata: Metadata = { title: { absolute: "Build Mac Apps · Free Mac apps, built in the open" } };

const orbit = getApp("orbit");

// Floating objects round the hero, like Perch's 3D props. Positions are % of the hero.
const floaters: { icon?: IconName; app?: "orbit" | "tidy"; x: number; y: number; d: number; tint: string }[] = [
  { app: "orbit", x: 7, y: 16, d: 0, tint: "" },
  { icon: "volume", x: 13, y: 52, d: 1.2, tint: "#4f46e5" },
  { icon: "brightness", x: 5, y: 80, d: 0.6, tint: "#e8590c" },
  { app: "tidy", x: 87, y: 14, d: 0.9, tint: "" },
  { icon: "tile", x: 84, y: 50, d: 0.3, tint: "#0b8a6a" },
  { icon: "folder", x: 91, y: 78, d: 1.5, tint: "#3b8ea5" },
];

const bento: { title: string; body: string; view: React.ReactNode }[] = [
  {
    title: "Windows",
    body: "Every open window with a live thumbnail. Pick one and it comes forward.",
    view: (
      <div className="space-y-1.5">
        {["Safari · Weekend trains", "Notes · Packing list", "Finder · Downloads"].map((t, i) => (
          <div key={t} className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs ${i === 1 ? "bg-accent text-accent-fg" : "bg-bg"}`}>
            <span className="h-4 w-6 rounded-[3px] bg-current opacity-30" />
            {t}
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Window Tile",
    body: "Columns or a 2×2 grid. Choose which window takes which slot.",
    view: (
      <div className="grid h-[86px] grid-cols-2 grid-rows-2 gap-1.5">
        {["#6a80e0", "#e89a64", "#6fb597", "#a585d8"].map((c) => (
          <span key={c} className="rounded-md" style={{ background: c }} />
        ))}
      </div>
    ),
  },
  {
    title: "Volume and brightness",
    body: "Point at either one and scroll. No reaching for the function row.",
    view: (
      <div className="space-y-3 pt-1">
        {[
          { icon: "volume" as const, v: 64 },
          { icon: "brightness" as const, v: 80 },
        ].map((r) => (
          <div key={r.icon} className="flex items-center gap-2.5">
            <Icon name={r.icon} size={16} className="text-muted" />
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg">
              <span className="block h-full rounded-full bg-accent" style={{ width: `${r.v}%` }} />
            </span>
            <span className="w-8 text-right font-mono text-xs text-muted">{r.v}%</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Settings",
    body: "Type a few letters to jump straight to a System Settings page.",
    view: (
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 rounded-lg border border-line bg-bg px-2.5 py-1.5 text-xs">
          <Icon name="search" size={13} className="text-muted" />
          disp<span className="v2-caret">|</span>
        </div>
        <div className="rounded-lg bg-accent px-2.5 py-1.5 text-xs text-accent-fg">Displays</div>
      </div>
    ),
  },
  {
    title: "Apps",
    body: "The apps you open most, fanned out one click away.",
    view: (
      <div className="flex flex-wrap gap-1.5">
        {["Safari", "Notes", "Mail", "Music", "Calendar"].map((a, i) => (
          <span key={a} className={`rounded-full px-2.5 py-1 text-xs ${i === 1 ? "bg-accent text-accent-fg" : "bg-bg"}`}>
            {a}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Clean Space",
    body: "Hide every app except the windows you just tiled.",
    view: (
      <div className="flex h-[86px] items-center gap-3">
        <div className="relative h-full flex-1 rounded-md bg-bg">
          {[10, 30, 50].map((l, i) => (
            <span key={l} className="absolute h-8 w-10 rounded" style={{ left: `${l}%`, top: `${15 + i * 20}%`, background: ["#6a80e0", "#e89a64", "#a585d8"][i] }} />
          ))}
        </div>
        <span className="text-muted">→</span>
        <div className="grid h-full flex-1 grid-cols-2 gap-1 rounded-md bg-bg p-1">
          <span className="rounded bg-[#6a80e0]" />
          <span className="rounded bg-[#e89a64]" />
        </div>
      </div>
    ),
  },
];

// DRAFT COPY: the "pricing" section becomes the three promises.
const promises = [
  { label: "Free", big: "$0", lines: ["No price, no trial", "No subscription", "Nothing locked, nothing expires"] },
  { label: "Open source", big: "All of it", lines: ["Every line on GitHub", "Read it before you run it", "Fix what bugs you"], best: true },
  { label: "Private", big: "On your Mac", lines: ["Runs on your Mac", "Your files stay there", "Only checks for updates"] },
];

const faq = [
  { q: "Why are the apps free?", a: "This is a fun project. The goal is good Mac apps that many people build together, not revenue." },
  { q: "Is it safe to open?", a: "Yes, it's completely safe. Orbit is open source, so you can read every line of its code on GitHub." },
  { q: "Does Orbit collect any data?", a: "No. Everything runs on your Mac and nothing is sent to us. The only request it makes is for the album cover when Spotify is playing." },
  { q: "Why do you ask for my email?", a: "To tell you when a new version or a new app is out. Nothing else, and you can unsubscribe any time." },
  { q: "Do I have to contribute?", a: "No. If you write code, we ask you to send one improvement back, but it's a request, not a condition." },
  { q: "Can I suggest an app?", a: "Yes. Open an issue on GitHub and describe the annoyance you want fixed." },
];

// DRAFT COPY: the privacy section. Each line is true of Orbit's code today.
const privacy = [
  { title: "Runs on your Mac", body: "Volume, windows, apps and media are all handled on your Mac. There's no Orbit server for them to go to." },
  { title: "No account", body: "Nothing to sign up for inside the app. Download it, open it, use it." },
  { title: "No tracking in the apps", body: "No analytics, no crash reporters, no ads. The apps don't report what you do." },
  { title: "Permissions only when needed", body: "Accessibility is asked for only to move windows; music control only the first time you use Media." },
  { title: "Read every line", body: "The code is open on GitHub, so anyone can check these promises for themselves." },
  { title: "One exception, said plainly", body: "When Spotify is playing, Orbit fetches the album cover from Spotify to tint the ring. That's it." },
];

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/orbit"
      className={`inline-flex items-center gap-3 rounded-full bg-fg py-3 pl-3 pr-6 text-base font-semibold text-bg shadow-xl shadow-black/10 transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <span className="overflow-hidden rounded-[10px]">
        <OrbitLogo size={30} />
      </span>
      Download Orbit for Mac
    </Link>
  );
}

export default function V2() {
  return (
    <div className="pt-8">
      <MenuBar />

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-4 pb-20 pt-16 text-center sm:pt-24">
          {floaters.map((f, i) => (
            <span
              key={i}
              aria-hidden
              className="v2-float absolute hidden xl:block"
              style={{ left: `${f.x}%`, top: `${f.y}%`, animationDelay: `${f.d}s` }}
            >
              {f.app === "orbit" && <OrbitLogo size={72} animated />}
              {f.app === "tidy" && <TidyLogo size={64} animated />}
              {f.icon && (
                <span className="v2-chip flex h-14 w-14 items-center justify-center rounded-2xl" style={{ color: f.tint }}>
                  <Icon name={f.icon} size={26} />
                </span>
              )}
            </span>
          ))}

          <div className="flex justify-center">
            <Logo size={88} animated />
          </div>
          {/* DRAFT COPY: small announcement pill, same style as "Scroll to explore". */}
          <Link
            href="/orbit"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-muted shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="v2-live-dot" />
            <span className="font-medium text-fg">Orbit v0.1 is out</span>
            <span aria-hidden>·</span>
            See what&apos;s new →
          </Link>
          <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            Free Mac apps,
            <br />
            built in the open<span className="text-accent">.</span>
          </h1>
          <div className="mt-12">
            <MusicCarousel />
          </div>
          <p className="mx-auto mt-10 max-w-md text-lg text-muted">
            Small tools that fix everyday Mac annoyances. Download them free, read the code, make them better.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <DownloadButton />
            <a
              href="#watch"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 text-base font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Icon name="play" size={16} />
              Watch demo
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">Free · Open source · macOS 14 or later</p>
          {orbit.downloadLabel && <p className="mt-1 font-mono text-xs text-muted">{orbit.downloadLabel}</p>}
          <div>
            <Counters page="/" />
          </div>
          <a
            href="#tour"
            className="mt-14 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-muted shadow-sm"
          >
            <span className="v2-mouse" /> Scroll to explore
          </a>
        </section>

        {/* Pinned tour */}
        <Stage />

        {/* Demo video */}
        {orbit.video && (
          <section id="watch" className="mx-auto max-w-5xl scroll-mt-16 px-4 pt-10">
            <div className="text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Take Orbit for a spin.</h2>
              <p className="mt-2 text-muted">25 seconds, start to finish.</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-[28px] border border-line bg-card shadow-2xl shadow-black/10">
              <video className="block w-full" src={orbit.video.src} poster={orbit.video.poster} controls muted playsInline preload="metadata" />
            </div>
          </section>
        )}

        {/* Bento */}
        <section className="mx-auto max-w-6xl px-4 pt-32">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">More in the ring.</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted">Seven slices, each one a shortcut you&apos;d otherwise hunt for.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bento.map((b) => (
              <div key={b.title} className="flex flex-col rounded-[24px] border border-line bg-card p-5 shadow-sm">
                <div className="rounded-2xl border border-line bg-soft/60 p-4">{b.view}</div>
                <h3 className="mt-5 font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm text-muted">{b.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/orbit" className="font-medium text-accent">
              Everything Orbit does →
            </Link>
          </p>
        </section>

        {/* Stacked apps, driven by scroll */}
        <AppStack />

        {/* Privacy */}
        <section id="privacy" className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-32">
          <div className="text-center">
            <p className="text-sm font-medium text-accent">Privacy</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">Everything stays on your Mac.</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted">
              Your windows, your music and your files never leave it. We couldn&apos;t look even if we wanted to.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {privacy.map((p, i) => (
              <div key={p.title} className="rounded-[24px] border border-line bg-card p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22a559]/12 text-[#22a559]">
                  {i === privacy.length - 1 ? "i" : "✓"}
                </span>
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
            On this website: your email is kept only to tell you about new versions. The visit counter saves the page and the
            time, with no cookies and no IP address.{" "}
            <Link href="/privacy" className="font-medium text-accent">
              Privacy policy →
            </Link>
          </p>
        </section>

        {/* Promises, in place of pricing */}
        <section className="mx-auto max-w-6xl px-4 pt-16">
          <div className="text-center">
            <p className="text-sm font-medium text-accent">The deal</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">Free. Keep it.</h2>
            <p className="mx-auto mt-3 max-w-md text-muted">No price, no account, no catch. Three promises instead.</p>
          </div>
          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-3">
            {promises.map((p) => (
              <div
                key={p.label}
                className={`relative flex flex-col rounded-[28px] border p-7 ${
                  p.best ? "border-transparent bg-fg text-bg shadow-2xl md:-my-3" : "border-line bg-card"
                }`}
              >
                {p.best && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-fg">
                    The point
                  </span>
                )}
                <span className={`text-sm font-medium ${p.best ? "opacity-70" : "text-muted"}`}>{p.label}</span>
                <span className="mt-2 text-4xl font-semibold tracking-tight">{p.big}</span>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                  {p.lines.map((l) => (
                    <li key={l} className="flex gap-2">
                      <span className={p.best ? "text-accent" : "text-[#22a559]"}>✓</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 pt-36">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Questions?</h2>
            <p className="mt-3 text-muted">A few things to know before you download.</p>
          </div>
          <div className="mt-10">
            <Faq items={faq} />
          </div>
        </section>

        {/* Closing */}
        <section className="relative isolate mt-36 overflow-hidden px-4 py-28 text-center">
          <div aria-hidden className="v2-glow absolute inset-0 -z-10" />
          <div className="flex justify-center">
            <OrbitLogo size={84} animated />
          </div>
          <h2 className="mx-auto mt-8 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Your Mac, one ring
            <br />
            away<span className="text-accent">.</span>
          </h2>
          <div className="mt-9">
            <DownloadButton />
          </div>
          <p className="mt-4 text-sm text-muted">Free · Open source · macOS 14 or later</p>
          {orbit.downloadLabel && <p className="mt-1 font-mono text-xs text-muted">{orbit.downloadLabel}</p>}
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-muted">
          <span className="flex items-center gap-2">
            <Logo size={20} /> {site.name}. Free and open source. Not made by or affiliated with Apple.
          </span>
          <div className="flex gap-5">
            <Link href="/contribute" className="hover:text-fg">
              Contribute
            </Link>
            <Link href="/privacy" className="hover:text-fg">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
