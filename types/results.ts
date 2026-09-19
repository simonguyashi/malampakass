// ============================================================================
// Types used by the automated data-pull system (NECTA / Lake Zone / TAMISEMI)
// ============================================================================

export type ExamType = "acsee" | "csee" | "ftna";

export type SubjectPerformance = {
  code: string;
  name: string;
  registered: number;
  sat: number;
  clean: number;
  pass: number;
  gpa: number;
  competency: string;
};

export type DivisionCounts = {
  I: number;
  II: number;
  III: number;
  IV: number;
  zero: number;
};

/** One centre's official result for one exam + year, as published on NECTA. */
export type NectaCentreResult = {
  centre: string; // e.g. "S0826"
  centreName: string; // e.g. "MALAMPAKA SECONDARY SCHOOL"
  region: string;
  exam: ExamType;
  year: number;
  registered: number;
  absent: number;
  sat: number;
  withheld: number;
  clean: number;
  passed: number;
  gpa: number;
  grade: string; // e.g. "C (GOOD)"
  divisions: DivisionCounts;
  subjects: SubjectPerformance[];
  sourceUrl: string;
  fetchedAt: string; // ISO timestamp
};

/** A Malampaka-related PDF discovered in the LAKE-ZONE GitHub repo. */
export type LakeZoneDocument = {
  id: string; // repo path — stable identifier
  title: string;
  region: string; // e.g. "SIMIYU"
  downloadUrl: string;
  htmlUrl: string;
  sha: string;
  sizeBytes: number;
  discoveredAt: string;
};

/**
 * A watched TAMISEMI page, snapshotted for change detection. TAMISEMI has
 * no stable API or predictable per-school URL, so we never auto-parse
 * structured data from it — we only detect *when a watched page changes*
 * and queue it for a human to review before anything is published.
 */
export type TamisemiSnapshot = {
  id: string;
  label: string;
  url: string;
  contentHash: string;
  excerpt: string;
  fetchedAt: string;
  status: "pending_review" | "approved" | "rejected" | "unchanged";
  reviewedAt?: string;
};
