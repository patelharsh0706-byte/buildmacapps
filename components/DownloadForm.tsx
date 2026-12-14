"use client";

import { useEffect, useId, useState } from "react";

type Props = {
  slug: string;
  name: string;
  hasDownload: boolean;
  placeholder: boolean;
  repo: string | null;
};

const storageKey = "bma-email";

function remembered(): string {
  try {
    return localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

/** Email, then the download starts. A returning visitor's email is prefilled. */
export function DownloadForm({ slug, name, hasDownload, placeholder, repo }: Props) {
  const fieldId = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => setEmail(remembered()), []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError(null);
    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, app: slug }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Something went wrong. Try again.");
      try {
        localStorage.setItem(storageKey, email.trim());
      } catch {}
      setUrl(data.downloadUrl);
      setState("done");
      if (data.downloadUrl) {
        const link = document.createElement("a");
        link.href = data.downloadUrl;
        link.download = "";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="mx-auto w-full max-w-md rounded-2xl border border-line bg-card p-5 text-left">
        <p className="font-semibold">
          {url ? `${name} is downloading.` : `You're on the list for ${name}.`}
        </p>
        <p className="mt-1 text-sm text-muted">
          {url ? (
            <>
              Didn&apos;t start?{" "}
              <a className="text-accent underline" href={url} download>
                Download again
              </a>
              .
            </>
          ) : (
            "We'll email you the day it's out."
          )}
        </p>
        {url?.endsWith(".dmg") && (
          <p className="mt-2 text-sm">Open the .dmg and drag {name} into Applications.</p>
        )}
        {url && placeholder && (
          <p className="mt-2 rounded-lg bg-soft px-3 py-2 text-xs text-muted">
            Preview site: this is a stand-in file, not the real app yet.
          </p>
        )}
        {repo && (
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <a className="rounded-full border border-line px-3 py-1.5 hover:bg-soft" href={repo}>
              Star on GitHub
            </a>
            <a className="rounded-full border border-line px-3 py-1.5 hover:bg-soft" href="/contribute">
              I&apos;m a developer
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-xl" noValidate>
      <div className="flex flex-col gap-2 rounded-3xl border border-line bg-card p-2 shadow-lg shadow-accent/10 sm:flex-row sm:rounded-full">
        <label className="sr-only" htmlFor={fieldId}>
          Email address
        </label>
        <input
          id={fieldId}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-lg outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-accent px-6 py-3 text-lg font-semibold text-accent-fg disabled:opacity-60"
        >
          {state === "sending" ? "One moment…" : hasDownload ? "Download for Mac" : "Notify me"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
