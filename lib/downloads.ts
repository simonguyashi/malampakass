// ----------------------------------------------------------------------------
// Downloads Centre index. Most documents are [PLACEHOLDER] until the school
// uploads a real file — file is null so the UI can show a "Coming soon"
// state instead of a broken link. The Form I joining instructions below are
// a real, currently-published document (linked from the school's own
// previous site).
// ----------------------------------------------------------------------------
export type DownloadDoc = {
  title: string;
  category: "Forms" | "Academics" | "Policies" | "Calendar";
  description: string;
  fileType: "PDF" | "DOCX";
  fileSize: string | null;
  updated: string;
  file: string | null;
};

export const DOWNLOADS: DownloadDoc[] = [
  {
    title: "Joining Instructions — Form I (O-Level)",
    category: "Forms",
    description: "Official joining instructions for newly selected Form I students.",
    fileType: "PDF",
    fileSize: null,
    updated: "[Placeholder]",
    file: "https://drive.google.com/file/d/18qcsBVzDU7uJpRVBB-UdkX9gPai57Bfp/view?usp=drive_link",
  },
  { title: "Joining Instructions — Form V (A-Level)", category: "Forms", description: "Official joining instructions for newly admitted Form V students.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "Required Documents Checklist", category: "Forms", description: "Documents needed to complete registration.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "Academic Calendar", category: "Calendar", description: "Term dates, holidays and key school events.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "Examination Timetable", category: "Calendar", description: "Internal and mock examination schedule.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "School Rules & Regulations", category: "Policies", description: "Code of conduct for students.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "Uniform Guidelines", category: "Policies", description: "Approved school uniform list.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "O-Level Subject Outline", category: "Academics", description: "Subjects taught from Form I to Form IV.", fileType: "DOCX", fileSize: null, updated: "[Placeholder]", file: null },
  { title: "A-Level Combinations Guide", category: "Academics", description: "Combinations offered with career guidance.", fileType: "PDF", fileSize: null, updated: "[Placeholder]", file: null },
];

export const DOWNLOAD_CATEGORIES: DownloadDoc["category"][] = [
  "Forms",
  "Calendar",
  "Academics",
  "Policies",
];
