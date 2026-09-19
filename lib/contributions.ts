import { store } from "@/lib/store";
import type { Contribution } from "@/types/contributions";

const KEY = "michango:list";

export async function listContributions(): Promise<Contribution[]> {
  const list = (await store.get<Contribution[]>(KEY)) ?? [];
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveContributions(list: Contribution[]): Promise<void> {
  await store.set(KEY, list);
}
