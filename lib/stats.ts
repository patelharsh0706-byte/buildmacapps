import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

// Local stand-in for the database, next to data/downloads.jsonl.
// data/visits.jsonl holds one line per visit: the page and the time. No IP address,
// no browser details, nothing that identifies the visitor.
const dir = path.join(process.cwd(), "data");
const visitsFile = path.join(dir, "visits.jsonl");
const downloadsFile = path.join(dir, "downloads.jsonl");

async function lines(file: string) {
  try {
    return (await readFile(file, "utf8")).split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

export async function recordVisit(page: string) {
  await mkdir(dir, { recursive: true });
  await appendFile(visitsFile, JSON.stringify({ page, at: new Date().toISOString() }) + "\n");
}

/** Downloads: different email addresses that clicked Download. Visits: every recorded visit. */
export async function readStats() {
  const emails = new Set<string>();
  for (const line of await lines(downloadsFile)) {
    try {
      const row = JSON.parse(line);
      if (row.kind === "download") emails.add(row.email);
    } catch {}
  }
  return { downloads: emails.size, visits: (await lines(visitsFile)).length };
}
