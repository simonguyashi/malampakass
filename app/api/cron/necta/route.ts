import { NextRequest, NextResponse } from "next/server";
import { fetchNectaCentreResult } from "@/lib/scrapers/necta";
import { store } from "@/lib/store";
import type { ExamType } from "@/types/results";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Exam types + years checked on every run. NECTA typically publishes
// ACSEE around Feb, CSEE around Jan, FTNA around Oct — new years get
// appended here as they approach; there's no need to remove old years,
// a repeat fetch of an already-published year just confirms it's
// unchanged (cheap, and catches late corrections).
const TARGETS: { exam: ExamType; year: number }[] = [
  { exam: "acsee", year: 2026 },
  { exam: "acsee", year: 2025 },
  { exam: "acsee", year: 2024 },
  { exam: "csee", year: 2026 },
  { exam: "csee", year: 2025 },
  { exam: "csee", year: 2024 },
  { exam: "ftna", year: 2026 },
  { exam: "ftna", year: 2025 },
  { exam: "ftna", year: 2024 },
];

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true; // no secret configured — open (fine for local dev only)
  return req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const results: Record<string, string> = {};

  for (const target of TARGETS) {
    const key = `necta:${target.exam}:${target.year}`;
    try {
      const fresh = await fetchNectaCentreResult(target.exam, target.year);
      if (fresh) {
        await store.set(key, fresh);
        results[key] = "updated";
      } else {
        results[key] = "not_published_yet";
      }
    } catch (err) {
      results[key] = `error: ${(err as Error).message}`;
    }
  }

  await store.set("necta:last_run", new Date().toISOString());

  return NextResponse.json({ ok: true, results });
}
