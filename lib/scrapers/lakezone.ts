import type { LakeZoneDocument } from "@/types/results";

// Community-maintained repo of Lake Zone regional mock-exam results.
// https://github.com/captainj3pic/LAKE-ZONE
const REPO_OWNER = "captainj3pic";
const REPO_NAME = "LAKE-ZONE";
const REGION_FOLDER = "SIMIYU";
const NAME_MATCH = /MALAMPAKA/i;

function authHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "MalampakaSecondarySchool/1.0",
  };
  // Optional: set GITHUB_TOKEN to raise the GitHub API rate limit from
  // 60/hour to 5,000/hour. Not required for a once-a-day cron.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

type GitHubContentItem = {
  type: "file" | "dir";
  name: string;
  path: string;
  sha: string;
  size: number;
  download_url: string | null;
  html_url: string;
};

/**
 * Lists every file in LAKE-ZONE/SIMIYU whose name mentions Malampaka.
 * Community repos like this one are reorganised occasionally, so this
 * only assumes the top-level structure "<region folder>/<file>.pdf" —
 * if the repo restructures into nested subfolders, this will need a
 * recursive walk (left as a follow-up, flagged clearly below).
 */
export async function fetchLakeZoneDocuments(): Promise<LakeZoneDocument[]> {
  const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${REGION_FOLDER}`;
  const res = await fetch(url, { headers: authHeaders(), cache: "no-store" });

  if (!res.ok) {
    throw new Error(`GitHub API error ${res.status} while listing ${REGION_FOLDER}/`);
  }

  const items = (await res.json()) as GitHubContentItem[];

  return items
    .filter((item) => item.type === "file" && NAME_MATCH.test(item.name) && item.download_url)
    .map((item) => ({
      id: item.path,
      title: item.name.replace(/\.pdf$/i, ""),
      region: REGION_FOLDER,
      downloadUrl: item.download_url as string,
      htmlUrl: item.html_url,
      sha: item.sha,
      sizeBytes: item.size,
      discoveredAt: new Date().toISOString(),
    }));
}
