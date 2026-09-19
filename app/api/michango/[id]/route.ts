import { NextRequest, NextResponse } from "next/server";
import { listContributions, saveContributions } from "@/lib/contributions";
import type { Contribution } from "@/types/contributions";

function isAdmin(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  return req.headers.get("authorization") === `Bearer ${secret}`;
}

/** PUT /api/michango/:id — admin only. Updates an existing contribution. */
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAdmin(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = (await req.json().catch(() => null)) as Partial<Contribution> | null;
  if (!body) {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  const list = await listContributions();
  const index = list.findIndex((c) => c.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "haipo (not found)" }, { status: 404 });
  }

  list[index] = {
    ...list[index],
    ...body,
    id: list[index].id, // id and createdAt are never overwritten by the client
    createdAt: list[index].createdAt,
    updatedAt: new Date().toISOString(),
  };
  await saveContributions(list);

  return NextResponse.json({ ok: true, contribution: list[index] });
}

/** DELETE /api/michango/:id — admin only. */
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAdmin(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const list = await listContributions();
  const next = list.filter((c) => c.id !== id);
  if (next.length === list.length) {
    return NextResponse.json({ error: "haipo (not found)" }, { status: 404 });
  }

  await saveContributions(next);
  return NextResponse.json({ ok: true });
}
