import Link from "next/link";
import { Suspense } from "react";
import { HeadlinePicker, HeadlineText } from "@/components/Headline";
import { Faq, Footer, Header, Promises } from "@/components/Chrome";
import { AppLogo, Logo } from "@/components/Logo";
import { apps, getApp, site } from "@/lib/apps";

// DRAFT COPY: three headline options. Preview each with /?h=1, /?h=2, /?h=3.
const headlines = [
  { title: "Free Mac apps, built in the open.", sub: "Small tools that fix everyday Mac annoyances. Download them free, read the code, make them better." },
  { title: "Mac apps anyone can use, and anyone can improve.", sub: "Every app here is free and open source. Use it as it is, or help build the next version." },
  { title: "The Mac apps we wished existed. Free.", sub: "Made by people who got tired of waiting. Open source, so you can fix what still bugs you." },
];

// DRAFT COPY: hero pill, points, button and small print.
const hero = {
  pill: "Orbit is out",
  pillNote: "Tidy is next",
  points: [
    { text: "Free, no trial", dot: "#22a559" },
    { text: "Open source", dot: "#3b8ea5" },
    { text: "Improved by the people who use it", dot: "#8b6cf0" },
  ],
  cta: "Download Orbit for Mac",
  meta: "Free · Open source · macOS 14 or later",
};

const orbit = getApp("orbit");

const steps = [
  { title: "Download", body: "Enter your email and the app downloads straight away." },
  { title: "Use", body: "It's the full app. Nothing is locked, nothing expires." },
  { title: "Improve", body: "Found a bug or want a feature? The code is on GitHub. Send a fix." },
];

const faq = [
  { q: "Why are the apps free?", a: "This is a fun project. The goal is good Mac apps that many people build together, not revenue." },
  { q: "Why do you ask for my email?", a: "To tell you when a new version or a new app is out. Nothing else, and you can unsubscribe any time." },
  { q: "Do I have to contribute?", a: "No. If you write code, we ask you to send one improvement back, but it's a request, not a condition." },
  { q: "Can I suggest an app?", a: "Yes. Open an issue on GitHub and describe the annoyance you want fixed." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl px-4">
        <section className="relative pt-10 text-center sm:pt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[36rem] max-w-4xl rounded-full bg-soft opacity-80 blur-3xl"
          />
          <div className="flex justify-center">
            <Logo size={132} animated />
          </div>
          <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-card px-4 py-1.5 text-sm shadow-sm">
            <span className="pulse-dot" />
            <span className="font-semibold">{hero.pill}</span>
            <span className="text-muted">· {hero.pillNote}</span>
          </p>
          <div className="mt-6">
            <Suspense fallback={<HeadlineText headline={headlines[0]} />}>
              <HeadlinePicker options={headlines} />
            </Suspense>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {hero.points.map((point) => (
              <li
                key={point.text}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium shadow-sm"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: point.dot }} />
                {point.text}
              </li>
            ))}
          </ul>
          <Link
            href="/orbit"
            className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 rounded-full border border-line bg-card px-6 py-4 text-lg font-semibold shadow-lg shadow-accent/10 transition-transform hover:-translate-y-0.5"
          >
            <span className="pulse-dot" />
            {hero.cta}
          </Link>
          <p className="mt-4 text-sm text-muted">{hero.meta}</p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
            <a href={site.github} className="font-medium hover:text-accent">
              See the code on GitHub
            </a>
            <span className="text-muted">•</span>
            <Link href="/contribute" className="font-medium hover:text-accent">
              Help build the next one
            </Link>
          </p>
        </section>

        {orbit.video && (
          <section className="mt-16">
            <Link
              href="/orbit"
              className="block overflow-hidden rounded-3xl border border-line bg-card shadow-2xl shadow-accent/10"
            >
              <video
                className="block w-full"
                src={orbit.video.src}
                poster={orbit.video.poster}
                autoPlay
                muted
                loop
                playsInline
              />
            </Link>
            <p className="mt-3 text-center text-sm text-muted">
              <span className="font-semibold text-fg">{orbit.name}</span> · {orbit.tagline}
            </p>
          </section>
        )}

        <section className="mt-16 grid gap-4 sm:grid-cols-2">
          {apps.map((app) => (
            <Link
              key={app.slug}
              href={`/${app.slug}`}
              className="group rounded-3xl border border-line bg-card p-6 transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-3 text-muted">
                  <AppLogo slug={app.slug} size={40} />
                  {app.kind}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 ${app.status === "live" ? "bg-soft text-accent" : "border border-line text-muted"}`}>
                  {app.status === "live" ? "Available" : "Coming soon"}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">{app.name}</h2>
              <p className="mt-1 font-medium">{app.tagline}</p>
              <p className="mt-2 text-sm text-muted">{app.blurb}</p>
              <p className="mt-5 text-sm font-medium text-accent">
                {app.status === "live" ? "Download free" : "Get notified"} →
              </p>
            </Link>
          ))}
        </section>

        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-card p-5">
                <span className="font-mono text-xs text-muted">Step {i + 1}</span>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Three promises</h2>
          <div className="mt-6">
            <Promises />
          </div>
        </section>

        <section className="mt-24 rounded-3xl border border-line bg-soft p-8 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Write code? Leave it better than you found it.</h2>
          <p className="mx-auto mt-2 max-w-lg text-muted">
            One fix, one feature, one clearer sentence in the docs. That&apos;s the whole deal.
          </p>
          <Link href="/contribute" className="mt-5 inline-block rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg">
            How to contribute
          </Link>
        </section>

        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Questions</h2>
          <div className="mt-6">
            <Faq items={faq} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
