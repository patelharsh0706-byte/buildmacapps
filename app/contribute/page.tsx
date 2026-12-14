import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import { apps } from "@/lib/apps";

export const metadata: Metadata = { title: "Contribute" };

// DRAFT COPY, including the pledge wording.
export default function Page() {
  const open = apps.filter((a) => a.repo);
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 pt-12 sm:pt-20">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Leave it better than you found it.</h1>
        <p className="mt-4 text-lg text-muted">
          Every app here is free. If you write code, the ask is simple: send one improvement back.
        </p>

        <section className="mt-10 rounded-3xl border border-line bg-soft p-6">
          <h2 className="font-semibold">The pledge</h2>
          <p className="mt-2 text-muted">
            &ldquo;I use these apps for free. If I can code, I&apos;ll fix one thing, add one thing, or explain one
            thing more clearly, and send it back.&rdquo;
          </p>
          <p className="mt-2 text-sm text-muted">Not a developer? Reporting a bug or an idea counts.</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Pick an app</h2>
          <div className="mt-5 grid gap-4">
            {open.map((app) => (
              <div key={app.slug} className="rounded-2xl border border-line bg-card p-5">
                <h3 className="font-semibold">{app.name}</h3>
                <p className="mt-1 text-sm text-muted">{app.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  <a className="rounded-full bg-fg px-3 py-1.5 font-medium text-bg" href={app.repo!}>
                    Code
                  </a>
                  <a className="rounded-full border border-line px-3 py-1.5" href={`${app.repo}/issues`}>
                    Open issues
                  </a>
                  <a className="rounded-full border border-line px-3 py-1.5" href={`${app.repo}/issues/new`}>
                    Report a bug or idea
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">How a change gets in</h2>
          <ol className="mt-5 list-decimal space-y-2 pl-5 text-muted">
            <li>Fork the app&apos;s repository on GitHub.</li>
            <li>Open it in Xcode, choose your own signing team, and press ⌘R.</li>
            <li>Make one focused change.</li>
            <li>Open a pull request that says what changed and why.</li>
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
