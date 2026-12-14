"use client";

import { useState } from "react";

// DRAFT COPY and sample numbers: a made-up Downloads folder for the demo.
const folder = "Downloads";

const kinds = [
  { name: "Images", color: "#0a84ff", count: 63 },
  { name: "PDFs", color: "#ff3b30", count: 35 },
  { name: "Office", color: "#5e5ce6", count: 27 },
  { name: "Important", color: "#e0a800", count: 23 },
  { name: "Installers", color: "#8e8e93", count: 12 },
  { name: "Media", color: "#d630d6", count: 12 },
  { name: "Archives", color: "#a2845e", count: 10 },
  { name: "Data", color: "#34c759", count: 4 },
];

const total = kinds.reduce((sum, k) => sum + k.count, 0);

// [file name, index into kinds]. Deliberately in no order.
const files: [string, number][] = [
  ["IMG_4821.heic", 0], ["invoice-march.pdf", 1], ["Zoom.pkg", 4], ["Q3 report.docx", 2],
  ["Screenshot 12.png", 0], ["photos.zip", 6], ["passport.pdf", 3], ["clip-final.mov", 5],
  ["export.csv", 7], ["logo-v2.png", 0], ["contract.pdf", 1], ["budget.xlsx", 2],
  ["Figma.dmg", 4], ["podcast.mp3", 5], ["IMG_4822.heic", 0], ["backup.tar.gz", 6],
  ["tax-2025.pdf", 3], ["slides.pptx", 2], ["receipt-881.pdf", 1], ["banner.jpg", 0],
  ["notes.docx", 2], ["data.json", 7], ["trailer.mp4", 5], ["fonts.zip", 6],
  ["Screenshot 13.png", 0], ["manual.pdf", 1], ["Slack.dmg", 4], ["lease.pdf", 3],
];

function ext(name: string) {
  return name.slice(name.lastIndexOf(".") + 1);
}

/** A pretend folder and a pretend Tidy panel: press Organize and the files sort. */
export function TidyDemo() {
  const [sorted, setSorted] = useState(false);

  return (
    <div className="rounded-3xl border border-line bg-soft p-4 sm:p-8">
      <p className="text-center text-sm font-medium text-muted">
        Try it. Press <span className="text-fg">Organize</span>.
      </p>
      <div className="mt-5 grid items-start gap-5 md:grid-cols-[1fr_19rem]">
        {/* The folder */}
        <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-xl">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-sm font-semibold">{folder}</span>
            <span className="ml-auto text-xs text-muted" aria-live="polite">
              {sorted ? `${kinds.length} folders` : `${total} loose files`}
            </span>
          </div>
          <div className="relative min-h-72">
            <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-3 p-5" aria-hidden={sorted}>
              {files.map(([name, kind], i) => (
                <div
                  key={name}
                  className="w-12 transition-all duration-500 ease-in-out motion-reduce:transition-none"
                  style={{
                    opacity: sorted ? 0 : 1,
                    transform: sorted
                      ? "scale(0.3)"
                      : `rotate(${((i * 37) % 13) - 6}deg) translateY(${((i * 17) % 9) - 4}px)`,
                    transitionDelay: `${sorted ? i * 18 : 250 + i * 12}ms`,
                  }}
                >
                  <div className="relative mx-auto flex h-12 w-10 items-end justify-center rounded-md border border-line bg-bg pb-1 shadow-sm">
                    <span
                      className="absolute inset-x-0 top-0 h-1.5 rounded-t-md"
                      style={{ background: kinds[kind].color }}
                    />
                    <span className="text-[9px] font-bold uppercase" style={{ color: kinds[kind].color }}>
                      {ext(name)}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-center text-[9px] text-muted">{name}</p>
                </div>
              ))}
            </div>
            <div
              className="pointer-events-none absolute inset-0 grid grid-cols-4 content-center gap-x-2 gap-y-6 p-5 sm:px-10"
              aria-hidden={!sorted}
            >
              {kinds.map((kind, i) => (
                <div
                  key={kind.name}
                  className="text-center transition-all duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    opacity: sorted ? 1 : 0,
                    transform: sorted ? "none" : "scale(0.6)",
                    transitionDelay: `${sorted ? 450 + i * 70 : 0}ms`,
                  }}
                >
                  <svg viewBox="0 0 24 24" className="mx-auto w-11 sm:w-14" aria-hidden>
                    <path
                      d="M2 6a2 2 0 0 1 2-2h5l2 2.5h9a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
                      fill="#3b9cff"
                    />
                    <circle cx="18" cy="16" r="2.5" fill={kind.color} stroke="#fff" strokeWidth="1" />
                  </svg>
                  <p className="mt-1 text-xs font-semibold">{kind.name}</p>
                  <p className="text-[11px] text-muted">{kind.count} items</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* The Tidy panel */}
        <div className="rounded-2xl border border-line bg-card p-4 text-left shadow-xl">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-fg text-bg">
              <svg viewBox="0 0 24 24" className="w-5" fill="currentColor" aria-hidden>
                <path d="M5 5h14l2 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5zm1.6 2-1.5 6H9a3 3 0 0 0 6 0h3.900l-1.500-6z" />
              </svg>
            </span>
            <div>
              <p className="font-semibold leading-tight">Tidy</p>
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <span className="size-1.5 rounded-full" style={{ background: sorted ? "#34c759" : "#ff9500" }} />
                {sorted ? "Nothing left to sort" : `${total} items ready to sort`}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {kinds.map((kind) => (
              <div key={kind.name} className="rounded-lg bg-bg px-1 py-2 text-center">
                <span className="mx-auto block size-4 rounded" style={{ background: kind.color }} />
                <p className="mt-1 truncate text-[10px]">{kind.name}</p>
                <p className="text-xs font-bold">{kind.count}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSorted(true)}
            disabled={sorted}
            className="mt-4 w-full rounded-xl bg-[#0a7aff] px-3 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-50"
          >
            {sorted ? `Organized ${total} items` : `Organize ${total} items in ${folder}`}
          </button>
          <button
            type="button"
            onClick={() => setSorted(false)}
            disabled={!sorted}
            className="mt-2 w-full rounded-xl bg-bg px-3 py-2.5 text-sm font-medium transition-opacity disabled:opacity-40"
          >
            ↩ Undo
          </button>
        </div>
      </div>
    </div>
  );
}
