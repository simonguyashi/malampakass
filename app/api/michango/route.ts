import { NextRequest, NextResponse } from "next/server";
import { listContributions, saveContributions } from "@/lib/contributions";
import type { Contribution } from "@/types/contributions";

// Same shared secret used by the other admin/editorial endpoints
// (see /api/admin/tamisemi-review) — kept separate from CRON_SECRET.
function isAdmin(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  return req.headers.get("authorization") === `Bearer ${secret}`;
}

/**
 * GET /api/michango
 *  - Public (no auth header): only active contributions, for the /michango page.
 *  - Admin (Authorization: Bearer <ADMIN_SECRET>): every contribution,
 *    active or not, for the admin panel.
 */
export async function GET(req: NextRequest) {
  const all = await listContributions();
  if (isAdmin(req)) {
    return NextResponse.json({ contributions: all });
  }
  return NextResponse.json({ contributions: all.filter((c) => c.active) });
}

/** POST /api/michango — admin only. Creates a new contribution. */
export async function POST(req: NextRequest) {
  if (!isAdmin(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => null)) as Partial<Contribution> | null;
  if (!body || !body.title || !body.accountNumber) {
    return NextResponse.json(
      { error: "title na accountNumber vinahitajika" },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const contribution: Contribution = {
    id: crypto.randomUUID(),
    title: body.title,
    description: body.description ?? "",
    amount: body.amount ?? "",
    accountName: body.accountName ?? "",
    accountNumber: body.accountNumber,
    paymentMethod: body.paymentMethod ?? "",
    deadline: body.deadline ?? "",
    active: body.active ?? true,
    createdAt: now,
    updatedAt: now,
  };

  const list = await listContributions();
  list.unshift(contribution);
  await saveContributions(list);

  return NextResponse.json({ ok: true, contribution });
}
