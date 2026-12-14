import Image from "next/image";
import type { AppInfo } from "@/lib/apps";
import { Faq, Footer, Header, Promises } from "./Chrome";
import { DownloadForm } from "./DownloadForm";
import { AppLogo } from "./Logo";

const dots = ["#22a559", "#3b8ea5", "#8b6cf0"];

function Download({ app }: { app: AppInfo }) {
  return (
    <DownloadForm
      slug={app.slug}
      name={app.name}
      hasDownload={app.downloadUrl !== null}
      placeholder={app.placeholderDownload}
      repo={app.repo}
      fileLabel={app.downloadLabel}
    />
  );
}

/**
 * The template every app page shares. `demo` replaces the video or image under the hero;
 * `install` is shown right after it.
 */
export function AppPage({ app, demo, install }: { app: AppInfo; demo?: React.ReactNode; install?: React.ReactNode }) {
  return (
    <div className={`contents theme-${app.slug}`}>
      <Header current={app.slug} />
      <main className="mx-auto w-full max-w-5xl px-4">
        <section className="relative pt-10 text-center sm:pt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[36rem] max-w-4xl rounded-full bg-soft opacity-80 blur-3xl"
          />
          <div className="flex justify-center">
            <AppLogo slug={app.slug} size={132} animated />
          </div>
          <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-card px-4 py-1.5 text-sm shadow-sm">
            <span className="pulse-dot" style={app.status === "live" ? undefined : { background: "var(--accent)" }} />
            <span className="font-semibold">{app.name}</span>
            <span className="text-muted">· {app.status === "live" ? "Free and open source" : "Coming soon"}</span>
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] font-bold tracking-tighter text-balance sm:text-7xl">
            {app.tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted text-pretty sm:text-2xl sm:leading-snug">{app.blurb}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {app.bullets.map((b, i) => (
              <li
                key={b}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium shadow-sm"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: dots[i % dots.length] }} />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Download app={app} />
            <p className="mt-4 text-sm text-muted">Free · {app.requires}</p>
            {app.repo && (
              <p className="mt-3 text-sm">
                <a className="font-medium hover:text-accent" href={app.repo}>
                  Source on GitHub
                </a>
              </p>
            )}
          </div>
        </section>

        <section className="mt-16">
          {demo ? (
            demo
          ) : app.video ? (
            <video
              className="w-full rounded-3xl border border-line bg-black shadow-2xl shadow-accent/10"
              src={app.video.src}
              poster={app.video.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
            />
          ) : app.image ? (
            <div className="flex justify-center rounded-3xl border border-line bg-soft p-8">
              <Image
                src={app.image.src}
                alt={app.image.alt}
                width={app.image.width}
                height={app.image.height}
                className="h-auto w-full max-w-xs rounded-2xl shadow-xl"
              />
            </div>
          ) : null}
        </section>

        {install && <section className="mt-24">{install}</section>}

        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">What {app.name} does</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {app.features.map((f) => (
              <article key={f.title} className="rounded-2xl border border-line bg-card p-6">
                <p className="text-sm font-medium text-accent">{f.title}</p>
                <h3 className="mt-1 text-lg font-semibold">{f.lead}</h3>
                <p className="mt-2 text-sm text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Your Mac today, or with {app.name}?
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-muted">
                <tr className="border-b border-line">
                  <th className="px-5 py-3 font-medium">Task</th>
                  <th className="px-5 py-3 font-medium">Mac today</th>
                  <th className="px-5 py-3 font-medium text-accent">{app.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {app.compare.map((row) => (
                  <tr key={row.task}>
                    <td className="px-5 py-3 font-medium">{row.task}</td>
                    <td className="px-5 py-3 text-muted">{row.mac}</td>
                    <td className="px-5 py-3">{row.app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {app.keys.length > 0 && (
          <section className="mt-24">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Four keys to learn</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {app.keys.map((k) => (
                <div key={k.keys} className="rounded-2xl border border-line bg-card p-5">
                  <kbd className="font-mono text-sm font-semibold">{k.keys}</kbd>
                  <p className="mt-2 text-sm text-muted">{k.does}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-24">
          <Promises />
        </section>

        {app.repo && (
          <section className="mt-24 rounded-3xl border border-line bg-soft p-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">Built in the open. Make it better.</h2>
            <p className="mx-auto mt-2 max-w-lg text-muted">
              {app.name} is everyone&apos;s to improve. If you write code, pick one thing and send it back.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 text-sm">
              <a className="rounded-full bg-fg px-4 py-2 font-medium text-bg" href={app.repo}>
                View the code
              </a>
              <a className="rounded-full border border-line bg-card px-4 py-2" href={`${app.repo}/issues`}>
                Open issues
              </a>
              <a className="rounded-full border border-line bg-card px-4 py-2" href={`${app.repo}/graphs/contributors`}>
                Contributors
              </a>
            </div>
          </section>
        )}

        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Questions</h2>
          <div className="mt-6">
            <Faq items={app.faq} />
          </div>
        </section>

        <section className="mt-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            {app.status === "live" ? `Get ${app.name}. It's free.` : `Be first to get ${app.name}.`}
          </h2>
          <div className="mt-6">
            <Download app={app} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
