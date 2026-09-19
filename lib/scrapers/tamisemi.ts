import crypto from "crypto";
import type { TamisemiSnapshot } from "@/types/results";

/**
 * TAMISEMI does not publish a documented API or a single stable URL per
 * school — selection/joining-instruction pages are organised by region,
 * council and admission round, and are re-published each cycle at new
 * locations. Because of that we deliberately do NOT attempt to
 * auto-parse structured admission data from these pages (that would be
 * fragile and could publish wrong information under the school's name).
 *
 * Instead: watch a small list of known pages, snapshot their text, and
 * only flag *when a watched page's content changes*. A human then
 * reviews the change (see /api/admin/tamisemi-review) before anything
 * reaches the public site.
 *
 * Add/replace URLs here once the school/office confirms the current,
 * correct TAMISEMI page(s) for Malampaka's region/council/selection.
 */
export const TAMISEMI_WATCH_LIST: { id: string; label: string; url: string }[] = [
  {
    id: "simiyu-region",
    label: "TAMISEMI — Mkoa wa Simiyu (ukurasa mkuu wa uchaguzi/taarifa)",
    url: "http://www.tamisemi.go.tz/simiyu-mkoa",
  },
  // TODO: ongeza hapa link mahususi ya "MALAMPAKA JOINING INSTRUCTION"
  // mara itakapothibitishwa na uongozi wa shule — ilitajwa kwenye
  // ripoti ya utafiti lakini haikuweza kufikiwa kikamilifu wakati huo.
];

function hashText(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

function extractReadableText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function checkTamisemiWatchItem(
  item: { id: string; label: string; url: string },
  previousHash: string | null
): Promise<TamisemiSnapshot> {
  const res = await fetch(item.url, {
    headers: { "User-Agent": "MalampakaSecondarySchool/1.0" },
    cache: "no-store",
  });
  const html = await res.text();
  const text = extractReadableText(html);
  const contentHash = hashText(text);

  const status: TamisemiSnapshot["status"] =
    previousHash && previousHash === contentHash ? "unchanged" : "pending_review";

  // Surface just the part mentioning Malampaka/Maswa so a reviewer
  // doesn't have to read the whole page to see what changed.
  const focusMatch = text.match(/.{0,200}(MALAMPAKA|MASWA).{0,200}/i);

  return {
    id: item.id,
    label: item.label,
    url: item.url,
    contentHash,
    excerpt: focusMatch ? focusMatch[0] : text.slice(0, 400),
    fetchedAt: new Date().toISOString(),
    status,
  };
}
