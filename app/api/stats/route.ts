import { readStats, recordVisit } from "@/lib/stats";

/** The two counters shown on the page. */
export async function GET() {
  return Response.json(await readStats());
}

/** Counts one visit. The browser sends this once per tab session; see Counters.tsx. */
export async function POST(request: Request) {
  let page = "/";
  try {
    const body = await request.json();
    if (typeof body.page === "string" && body.page.startsWith("/") && body.page.length < 100) page = body.page;
  } catch {}
  await recordVisit(page);
  return Response.json(await readStats());
}
