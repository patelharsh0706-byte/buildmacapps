import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";

export const metadata: Metadata = { title: "Privacy" };

// DRAFT COPY: must match what the site really does before launch.
export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 pt-12 sm:pt-20">
        <h1 className="text-4xl font-semibold tracking-tight">Privacy</h1>
        <div className="mt-6 space-y-4 text-muted">
          <p>
            <strong className="text-fg">What we collect.</strong> Your email address, which app you asked for, and
            when, plus how you use this website (below).
          </p>
          <p>
            <strong className="text-fg">What it&apos;s for.</strong> Telling you about new versions and new apps.
            We don&apos;t sell or share it.
          </p>
          <p>
            <strong className="text-fg">This website.</strong> We use cookies and an analytics tool to see how
            visitors use the site, such as clicks, scrolling and page views. Anything you type is hidden.
          </p>
          <p>
            <strong className="text-fg">The apps.</strong> They run on your Mac and send nothing to us.
          </p>
          <p>
            <strong className="text-fg">Leaving.</strong> Every email has an unsubscribe link, and you can ask us to
            delete your address at any time.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
