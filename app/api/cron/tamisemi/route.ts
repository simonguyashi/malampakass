import { NextRequest, NextResponse } from "next/server";
import { TAMISEMI_WATCH_LIST, checkTamisemiWatchItem } from "@/lib/scrapers/tamisemi";
import { store } from "@/lib/store";
import type { TamisemiSnapshot } from "@/types/results";

export const dynamic = "force-dynamic";

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true;
  return req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const changed: TamisemiSnapshot[] = [];

  for (const item of TAMISEMI_WATCH_LIST) {
    try {
      const previous = await store.get<TamisemiSnapshot>(`tamisemi:${item.id}`);
      const snapshot = await checkTamisemiWatchItem(item, previous?.contentHash ?? null);
      await store.set(`tamisemi:${item.id}`, snapshot);

      if (snapshot.status === "pending_review") {
        changed.push(snapshot);
        const queueKey = "tamisemi:review_queue";
        const queue = (await store.get<TamisemiSnapshot[]>(queueKey)) ?? [];
        queue.unshift(snapshot);
        await store.set(queueKey, queue.slice(0, 50)); // keep the most recent 50
      }
    } catch (err) {
      // A single watch item failing (e.g. temporary DNS/timeout) shouldn't
      // stop the rest of the list from being checked.
      console.error(`TAMISEMI watch failed for ${item.id}:`, err);
    }
  }

  await store.set("tamisemi:last_run", new Date().toISOString());

  return NextResponse.json({ ok: true, changed: changed.length });
}
