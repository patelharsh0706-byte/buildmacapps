import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Chrome";
import { AppLogo } from "@/components/Logo";
import { getApp } from "@/lib/apps";
import { releases, type Release } from "@/lib/releases";

export const metadata: Metadata = {
  title: "What's new",
  description: "Release notes for Orbit: what's new, improved and fixed in each version.",
};

const groups: { key: "added" | "improved" | "fixed"; label: string; dot: string }[] = [
  { key: "added", label: "New", dot: "#3fd4a6" },
  { key: "improved", label: "Improved", dot: "#6a80e0" },
  { key: "fixed", label: "Fixed", dot: "#e89a64" },
];

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function ReleaseCard({ release, latest }: { release: Release; latest: boolean }) {
  const app = getApp(release.app);
  return (
    <article id={`v${release.version}`} className="relative scroll-mt-24 pl-10 sm:pl-14">
      {/* Timeline dot */}
      <span
        aria-hidden
        className={`absolute left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-bg sm:left-[15px] ${latest ? "bg-accent" : "bg-line"}`}
      />
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-sm font-semibold shadow-sm">
          <AppLogo slug={app.slug} size={18} />
          {app.name} v{release.version}
        </span>
        {latest && (
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-white">Latest</span>
        )}
        <time dateTime={release.date} className="text-sm text-muted">
          {formatDate(release.date)}
        </time>
      </div>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{release.title}</h2>

      <div className="mt-6 space-y-6 rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-8">
        {groups.map(({ key, label, dot }) => {
          const items = release[key];
          if (!items?.length) return null;
          return (
            <section key={key}>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
                {label}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {items.map((item) => {
                  const [head, ...rest] = item.split(": ");
                  return (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      <span>
                        {rest.length ? (
                          <>
                            <strong className="font-semibold">{head}:</strong>{" "}
                            <span className="text-muted">{rest.join(": ")}</span>
                          </>
                        ) : (
                          <span className="text-muted">{item}</span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 pt-12 sm:pt-20">
        <p className="text-sm font-semibold text-accent">Release notes</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">What&apos;s new</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Every version of Orbit, and what it brought. Orbit updates itself, so you get each one for free.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/orbit" className="font-medium text-accent">
            Get Orbit →
          </Link>
        </p>

        <div className="relative mt-14 space-y-16">
          {/* Timeline line */}
          <span aria-hidden className="absolute bottom-0 left-[13px] top-3 w-px bg-line sm:left-[21px]" />
          {releases.map((r, i) => (
            <ReleaseCard key={`${r.app}-${r.version}`} release={r} latest={i === 0} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
