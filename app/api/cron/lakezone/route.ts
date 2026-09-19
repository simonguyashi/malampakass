import { NextRequest, NextResponse } from "next/server";
import { fetchLakeZoneDocuments } from "@/lib/scrapers/lakezone";
import { store } from "@/lib/store";
import type { LakeZoneDocument } from "@/types/results";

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

  try {
    const docs = await fetchLakeZoneDocuments();
    const previous = (await store.get<LakeZoneDocument[]>("lakezone:documents")) ?? [];
    const previousShas = new Set(previous.map((d) => d.sha));
    const newOnes = docs.filter((d) => !previousShas.has(d.sha));

    await store.set("lakezone:documents", docs);
    await store.set("lakezone:last_run", new Date().toISOString());

    return NextResponse.json({
      ok: true,
      total: docs.length,
      new: newOnes.length,
      newDocuments: newOnes,
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
