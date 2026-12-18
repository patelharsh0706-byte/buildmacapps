"use client";

import { useState } from "react";
import { OrbitLogo } from "./Logo";

/** Orbit's menu bar icon, drawn after the SF Symbol it uses (circle.hexagongrid.circle). */
function MenuIcon({ className }: { className?: string }) {
  const dots = [[12, 12], [16, 12], [8, 12], [14, 8.5], [10, 8.5], [14, 15.5], [10, 15.5]];
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="currentColor" />
      ))}
    </svg>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col rounded-3xl border border-line bg-card p-5 sm:p-6">
      <p className="flex items-center gap-3 font-semibold">
        <span className="flex size-7 items-center justify-center rounded-full bg-accent text-sm text-accent-fg">{n}</span>
        {title}
      </p>
      <div className="mt-5 flex flex-1 items-center justify-center">{children}</div>
    </div>
  );
}

// DRAFT COPY: step titles, menu bar note and first-open note.
export function OrbitInstall() {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Install it in a few seconds</h2>
      <p className="mt-2 text-muted">No installer. Drag it in, open it, and Orbit waits in your menu bar.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Step n={1} title="Open Orbit-v0.2.dmg and drag Orbit into Applications">
          <div className="w-full max-w-sm overflow-hidden rounded-xl border border-line bg-bg shadow-lg">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="mx-auto pr-10 text-xs font-medium text-muted">Orbit</span>
            </div>
            <div className="flex items-center justify-around px-4 py-7">
              <div className="text-center">
                <div className="install-drag">
                  <OrbitLogo size={64} />
                </div>
                <p className="mt-2 text-xs font-medium">Orbit</p>
              </div>
              <svg viewBox="0 0 48 16" className="w-14 text-accent" aria-hidden>
                <path d="M2 8h40m-7-6 7 6-7 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="text-center">
                <svg viewBox="0 0 24 24" className="mx-auto w-16" aria-hidden>
                  <path d="M2 6a2 2 0 0 1 2-2h5l2 2.5h9a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#3b9cff" />
                  <path d="M12 9.5l-3.5 7h1.6l.6-1.3h2.6l.6 1.3h1.6zm-.6 4.5.6-1.4.6 1.4z" fill="#fff" />
                </svg>
                <p className="mt-2 text-xs font-medium">Applications</p>
              </div>
            </div>
          </div>
        </Step>

        <Step n={2} title="Open Orbit, then find it in your menu bar">
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-3 rounded-t-xl border border-line bg-bg/90 px-3 py-1.5 text-xs shadow-sm backdrop-blur">
              <span className="font-semibold">Finder</span>
              <span className="hidden text-muted sm:inline">File</span>
              <span className="hidden text-muted sm:inline">Edit</span>
              <span className="text-muted">View</span>
              <span className="ml-auto flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  aria-label="Orbit menu"
                  className={`relative rounded-md p-1 transition-colors ${open ? "bg-accent text-accent-fg" : "hover:bg-soft"}`}
                >
                  <MenuIcon className="size-4" />
                  {!open && <span className="pulse-dot absolute -top-0.5 -right-0.5 scale-75" />}
                </button>
                <svg viewBox="0 0 24 24" className="size-4 text-fg" fill="currentColor" aria-hidden>
                  <path d="M12 18.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M12 13c2 0 3.8.8 5 2.1l-1.4 1.4A5 5 0 0 0 12 15a5 5 0 0 0-3.6 1.5L7 15.1A7 7 0 0 1 12 13m0-5c3.4 0 6.4 1.3 8.6 3.5l-1.4 1.4A10 10 0 0 0 12 10a10 10 0 0 0-7.2 2.9l-1.4-1.4A12 12 0 0 1 12 8" />
                </svg>
                <span className="flex h-2.5 w-5 items-center rounded-sm border border-fg/70 p-px">
                  <span className="h-full w-3/4 rounded-[1px] bg-fg" />
                </span>
                <span className="font-medium">9:41</span>
              </span>
            </div>
            <div className="relative h-44 rounded-b-xl border border-t-0 border-line bg-gradient-to-br from-soft to-bg">
              {open && (
                <div
                  role="menu"
                  className="absolute top-1.5 right-16 w-56 rounded-lg border border-line bg-card p-1 text-sm shadow-xl"
                >
                  <p role="menuitem" className="flex justify-between rounded-md bg-accent px-2.5 py-1.5 text-accent-fg">
                    Open Orbit <span className="opacity-80">⌥Space</span>
                  </p>
                  <p role="menuitem" className="flex justify-between rounded-md px-2.5 py-1.5">
                    Settings… <span className="text-muted">⌘,</span>
                  </p>
                  <hr className="mx-2.5 my-1 border-line" />
                  <p role="menuitem" className="flex justify-between rounded-md px-2.5 py-1.5">
                    Quit Orbit <span className="text-muted">⌘Q</span>
                  </p>
                </div>
              )}
              <p className="absolute inset-x-0 bottom-3 text-center text-xs text-muted">
                {open ? "Or just press ⌥ Space anywhere." : "Click the Orbit icon."}
              </p>
            </div>
          </div>
        </Step>
      </div>

      <p className="mt-4 rounded-2xl border border-line bg-soft px-5 py-3 text-sm text-muted">
        <span className="font-semibold text-fg">First time you open it:</span> if macOS says it can&apos;t verify
        Orbit, open System Settings → Privacy &amp; Security, scroll down and click{" "}
        <span className="font-semibold text-fg">Open Anyway</span>. You only do this once.
      </p>
    </div>
  );
}
