import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { apps } from "@/lib/apps";

// Local stand-in for the database: one JSON line per sign-up in data/downloads.jsonl.
// Swap the appendFile call for a Supabase insert before deploying.
const file = path.join(process.cwd(), "data", "downloads.jsonl");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Saves the address as a Loops contact with the API key. Upsert, so a returning visitor is not an error.
 * No confirmation email: Loops applies double opt-in only to its form endpoint. Once
 * NEXT_PUBLIC_LOOPS_FORM_ID is set, the browser sends the sign-up through that form instead, and this is skipped.
 * A Loops failure is logged and never blocks the download.
 */
async function saveToLoops(email: string, appSlug: string) {
  const key = process.env.LOOPS_API_KEY?.trim();
  if (!key || process.env.NEXT_PUBLIC_LOOPS_FORM_ID?.trim()) return;
  try {
    const response = await fetch("https://app.loops.so/api/v1/contacts/update", {
      method: "PUT",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, userGroup: appSlug, source: "buildmacapps.com" }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("Loops contact save failed", response.status, await response.text());
  } catch (err) {
    console.error("Loops contact save failed", err);
  }
}

export async function POST(request: Request) {
  let body: { email?: unknown; app?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const app = apps.find((a) => a.slug === body.app);
  if (!emailPattern.test(email) || email.length > 254) {
    return Response.json({ error: "That doesn't look like an email address." }, { status: 400 });
  }
  if (!app) return Response.json({ error: "Unknown app." }, { status: 400 });

  const row = { email, app: app.slug, kind: app.downloadUrl ? "download" : "notify", created_at: new Date().toISOString() };
  // The local log only works on a writable disk (your Mac). On Vercel the disk is read-only,
  // so a failed write is skipped: Loops keeps the address and the download still starts.
  try {
    await mkdir(path.dirname(file), { recursive: true });
    await appendFile(file, JSON.stringify(row) + "\n");
  } catch (err) {
    console.warn("Local sign-up log skipped", err instanceof Error ? err.message : err);
  }
  await saveToLoops(email, app.slug);
  return Response.json({ downloadUrl: app.downloadUrl });
}
