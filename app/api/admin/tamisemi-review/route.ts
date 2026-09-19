import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import type { TamisemiSnapshot } from "@/types/results";

// Separate secret from CRON_SECRET on purpose — this endpoint lets a
// human make editorial decisions, not just trigger a scheduled job.
function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false; // must be explicitly configured — no open default
  return req.headers.get("authorization") === `Bearer ${secret}`;
}

/** GET: list TAMISEMI page changes waiting for review. */
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const queue = (await store.get<TamisemiSnapshot[]>("tamisemi:review_queue")) ?? [];
  return NextResponse.json({ queue: queue.filter((s) => s.status === "pending_review") });
}

/** POST { id, decision: "approved" | "rejected" }: record a review decision. */
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => null)) as { id?: string; decision?: string } | null;
  const { id, decision } = body ?? {};

  if (!id || (decision !== "approved" && decision !== "rejected")) {
    return NextResponse.json(
      { error: "Tuma { id, decision } ambapo decision ni 'approved' au 'rejected'." },
      { status: 400 }
    );
  }

  const queue = (await store.get<TamisemiSnapshot[]>("tamisemi:review_queue")) ?? [];
  const updated = queue.map((s) =>
    s.id === id ? { ...s, status: decision, reviewedAt: new Date().toISOString() } : s
  );
  await store.set("tamisemi:review_queue", updated);

  return NextResponse.json({ ok: true });
}
