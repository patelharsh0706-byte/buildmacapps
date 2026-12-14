import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { apps } from "@/lib/apps";

// Local stand-in for the database: one JSON line per sign-up in data/downloads.jsonl.
// Swap the appendFile call for a Supabase insert before deploying.
const file = path.join(process.cwd(), "data", "downloads.jsonl");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, JSON.stringify(row) + "\n");
  return Response.json({ downloadUrl: app.downloadUrl });
}
