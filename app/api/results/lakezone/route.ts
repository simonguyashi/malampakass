import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import type { LakeZoneDocument } from "@/types/results";

export async function GET() {
  const documents = (await store.get<LakeZoneDocument[]>("lakezone:documents")) ?? [];
  return NextResponse.json({ documents });
}
