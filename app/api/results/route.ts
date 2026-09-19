import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import type { NectaCentreResult } from "@/types/results";

/**
 * GET /api/results            → every stored NECTA result (for a results archive page)
 * GET /api/results?exam=acsee&year=2025 → one specific result
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const exam = searchParams.get("exam");
  const year = searchParams.get("year");

  if (exam && year) {
    const data = await store.get<NectaCentreResult>(`necta:${exam}:${year}`);
    return NextResponse.json({ result: data });
  }

  const keys = (await store.keys("necta:")).filter((k) => k !== "necta:last_run");
  const all = await Promise.all(keys.map((k) => store.get<NectaCentreResult>(k)));
  const results = all
    .filter((r): r is NectaCentreResult => Boolean(r))
    .sort((a, b) => b.year - a.year || a.exam.localeCompare(b.exam));

  return NextResponse.json({ results });
}
