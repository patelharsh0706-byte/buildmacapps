import Link from "next/link";
import { Logo } from "@/components/Logo";
import { apps, site } from "@/lib/apps";

/** The thin strip above the nav that links to the other apps. */
export function MoreApps({ current }: { current?: string }) {
  const others = apps.filter((a) => a.slug !== current);
  return (
    <div className="border-b border-line text-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 text-muted">
        <span>{current ? "More apps from us" : "Our apps"}</span>
        {others.map((a) => (
          <Link key={a.slug} href={`/${a.slug}`} className="hover:text-fg">
            <span className="font-semibold text-fg">{a.name}</span> {a.kind}
            {a.status === "soon" ? " · soon" : ""} ↗
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header({ current }: { current?: string }) {
  return (
    <header>
      <MoreApps current={current} />
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Logo size={26} />
          {site.name}
        </Link>
        <div className="flex items-center gap-5 text-sm text-muted">
          <Link href="/contribute" className="hover:text-fg">
            Contribute
          </Link>
          <a href={site.github} className="hover:text-fg">
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-muted">
        <span>
          {site.name}. Free and open source. Not made by or affiliated with Apple.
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
  );
}

export function Promises() {
  // DRAFT COPY. "Safe / checked by Apple" is left out until releases are notarized.
  const items = [
    { title: "Free", body: "No price, no trial, no subscription." },
    { title: "Open source", body: "All the code is on GitHub for anyone to read." },
    { title: "Private", body: "The apps run on your Mac. Your files and activity stay there." },
  ];
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.title} className="rounded-2xl border border-line bg-card p-5">
          <span className="font-mono text-xs text-muted">0{i + 1}</span>
          <h3 className="mt-2 font-semibold">{item.title}.</h3>
          <p className="mt-1 text-sm text-muted">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-card">
      {items.map((item) => (
        <details key={item.q} className="group px-5 py-4">
          <summary className="cursor-pointer list-none font-medium">
            {item.q}
            <span className="float-right text-muted group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-sm text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
