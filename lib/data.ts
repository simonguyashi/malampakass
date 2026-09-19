// ============================================================================
// MALAMPAKA SECONDARY SCHOOL — SITE DATA
//
// Sources:
//  - NECTA official results (centre S0826): https://onlinesys.necta.go.tz
//  - TAMISEMI selection/placement records (see lib/scrapers/tamisemi.ts)
//  - The school's own previous website (mlpss.blogspot.com) — motto, contact
//    details, logo, staff names/photos, campus photos
//  - Preliminary fact-checked research report (Sept 2026)
//
// Fields marked [PLACEHOLDER] are not yet confirmed by school administration
// and must not be treated as official until they are. Per the research
// report's own caution: do not invent founding years, rankings, staff
// numbers, or facility details to make the site "look complete" — an
// honest [PLACEHOLDER] is better than a confident guess.
// ============================================================================

import type { IconName } from "@/types";

export const SCHOOL = {
  name: "Malampaka Secondary School",
  shortName: "MLPSS",
  logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhOCXJy6hMJ2LVsl2xpZULy1-kEEWQzmF5A5VLPSbjZHNC_CANU_4jqdWwbhWBiCvJ4MOmsxEcb0j-ETSVKLXQ2a7gqYu331mz3_MgyXtBSyWv0Z_IC5SmUdfLezjMNmoG1yb7YUd37OhV6In_wtqDMzuBWW6kpRjGuL0XDTWJJC2dbenk-zRUHKbDQjQ/w330-h313/width_212.webp",
  centreNumber: "S0826", // verified — NECTA ACSEE/CSEE/FTNA centre code
  // [PLACEHOLDER] Government registration number not publicly verified.
  registrationNumber: "[PLACEHOLDER]",
  // [PLACEHOLDER] Founding year not publicly verified — do not invent one.
  registeredYear: null as number | null,
  ownership: "Government (Public)", // medium-high confidence — govt school lists
  // [PLACEHOLDER] Boarding vs Day not fully confirmed. TAMISEMI Form V
  // placement records reference boarding for some students; needs the
  // school office to confirm the current status.
  boarding: "[PLACEHOLDER — kuthibitishwa na shule]",
  // [PLACEHOLDER] Not explicitly published — most government secondary
  // schools are mixed, but this hasn't been confirmed for Malampaka.
  gender: "[PLACEHOLDER — kuthibitishwa na shule]",
  levels: "O-Level & A-Level", // verified — NECTA CSEE + ACSEE centre
  motto: "Hekima na Umoja",
  phone: "+255 786 779 790",
  email: "josephmasalah24@gmail.com",
  // Candidate address as used on the school's own previous site — medium-low
  // confidence per the research report; should be confirmed as the official
  // postal address.
  address: "S.L.P 82, Maswa, Simiyu, Tanzania",
  ward: "Malampaka",
  council: "Maswa District Council",
  region: "Simiyu",
  // [PLACEHOLDER] No official social accounts have been verified yet.
  instagram: "",
  facebook: "",
  // No official "school profile" site like shuleyetu exists for Malampaka —
  // the strongest public verification is the NECTA results record itself.
  profileUrl: "https://onlinesys.necta.go.tz/results/2025/acsee/results/s0826.htm",
  // [PLACEHOLDER] No verified GPS pin — this is a text query for the map
  // embed only, not a confirmed coordinate.
  mapsEmbedQuery: "Malampaka, Maswa, Simiyu, Tanzania",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15945.45260195593!2d33.88333!3d-3.13333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19ca35086971960d%3A0x673992b45e2f759c!2sMalampaka!5e0!3m2!1sen!2stz!4v1710000000000",
};

// ----------------------------------------------------------------------------
// NECTA performance record — official, published results for centre S0826.
// FTNA and CSEE rows are pending the automated NECTA pull (see
// /lib/scrapers/necta.ts) picking them up; only ACSEE has confirmed public
// figures on hand right now.
// ----------------------------------------------------------------------------
export const EXAM_RESULTS = [
  {
    exam: "ACSEE",
    label: "Advanced Certificate (Form VI)",
    year: 2025,
    gpa: "2.2277",
    grade: "C (Good)",
    passRate: "100%",
    sat: 101,
    passed: 101,
    source: "https://onlinesys.necta.go.tz/results/2025/acsee/results/s0826.htm",
  },
  {
    exam: "ACSEE",
    label: "Advanced Certificate (Form VI)",
    year: 2024,
    gpa: "1.7320",
    grade: "B (Very Good)",
    passRate: "100%",
    sat: 97,
    passed: 97,
    source: "https://onlinesys.necta.go.tz/results/2024/acsee/results/s0826.htm",
  },
  {
    exam: "CSEE",
    label: "Certificate of Secondary Education (Form IV)",
    year: 2025,
    gpa: "[PLACEHOLDER]",
    grade: "[PLACEHOLDER]",
    passRate: "[PLACEHOLDER]",
    sat: 0,
    passed: 0,
    source: "https://matokeo.necta.go.tz/results/2025/csee/results/s0826.htm",
  },
  {
    exam: "FTNA",
    label: "Form Two National Assessment",
    year: 2025,
    gpa: "[PLACEHOLDER]",
    grade: "[PLACEHOLDER]",
    passRate: "[PLACEHOLDER]",
    sat: 0,
    passed: 0,
    source: "https://onlinesys.necta.go.tz/results/2025/ftna/results/S0826.htm",
  },
];

// Honest, source-backed record — no invented rankings or "only school to..."
// superlatives (the research report explicitly warns against these).
export const ACHIEVEMENTS = [
  "ACSEE 2024: wanafunzi 94 kati ya 97 (asilimia 97) walipata Division I — GPA ya kituo 1.7320, Daraja B (Very Good)",
  "ACSEE 2025: wanafunzi wote 101 waliofanya mtihani walifaulu — Daraja C (Good)",
  "Matokeo yote yanapatikana rasmi kwenye tovuti ya NECTA — kituo S0826",
  "[PLACEHOLDER] Mafanikio mengine (michezo, sanaa, mashindano ya kitaaluma) yanasubiri taarifa kutoka uongozi wa shule",
];

// Best-performing subjects, ACSEE 2025 (GPA scale — lower is better on NECTA's scale).
// This is the actual, currently-published NECTA subject table for S0826 —
// "General Studies" appears here because it was genuinely examined that
// year; going forward the curriculum replaces it with "Historia ya
// Tanzania na Maadili" (reflected in ALEVEL_SUBJECTS below), but historical
// exam records are left as NECTA actually published them.
export const TOP_SUBJECTS = [
  { name: "Geography", gpa: "2.8395", pass: "100%" },
  { name: "English Language", gpa: "2.8966", pass: "100%" },
  { name: "Chemistry", gpa: "2.9756", pass: "100%" },
  { name: "History", gpa: "3.0000", pass: "100%" },
  { name: "Kiswahili", gpa: "3.1935", pass: "100%" },
  { name: "Biology", gpa: "3.2439", pass: "100%" },
  { name: "Physics", gpa: "3.5000", pass: "100%" },
  { name: "General Studies", gpa: "4.2970", pass: "100%" },
  { name: "Basic Applied Mathematics", gpa: "4.3902", pass: "98%" },
];

// ----------------------------------------------------------------------------
// Animated statistics band — every figure below is a real, published NECTA
// number for centre S0826 (no invented "years of excellence" style stat,
// since the founding year isn't confirmed).
// ----------------------------------------------------------------------------
export const STATS = [
  { label: "ACSEE 2025 Candidates", value: 101, suffix: "" },
  { label: "ACSEE 2024 Division I Students", value: 94, suffix: "" },
  { label: "A-Level Subjects (ACSEE)", value: 9, suffix: "" },
  { label: "ACSEE 2025 Pass Rate", value: 100, suffix: "%" },
];

// ----------------------------------------------------------------------------
// Why Choose Malampaka — value pillars, grounded in verified facts only
// ----------------------------------------------------------------------------
export const VALUE_PILLARS: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "ShieldCheck",
    title: "Government-Registered School",
    description:
      "A public secondary school under Maswa District Council, recognised as NECTA examination centre S0826.",
  },
  {
    icon: "GraduationCap",
    title: "O-Level & A-Level Education",
    description:
      "Malampaka offers education from Form I through Form VI, sitting both CSEE and ACSEE national examinations.",
  },
  {
    icon: "BookOpen",
    title: "Verified NECTA Track Record",
    description:
      "ACSEE results for 2024 and 2025 are officially published by NECTA and publicly checkable at any time.",
  },
  {
    icon: "Users",
    title: "Dedicated Teaching Staff",
    description:
      "Teachers covering Mathematics, ICT, Physics, Chemistry, Biology, English, Geography and Languages.",
  },
  {
    icon: "Star",
    title: "\u201cHekima na Umoja\u201d",
    description:
      "Wisdom and Unity — the school's guiding motto, reflected in its academic and administrative departments.",
  },
  {
    icon: "Trophy",
    title: "Structured Academic & Discipline Departments",
    description:
      "Dedicated Academic and Discipline departments oversee day-to-day teaching standards and student conduct.",
  },
];

// ----------------------------------------------------------------------------
// A-Level combinations. PCB is supported by TAMISEMI Form V placement
// records and by the ACSEE subject table (Physics, Chemistry, Biology are
// all examined at this centre). CBG, HGL and HGK come from a third-party
// education listing and are NOT yet confirmed by the school — flagged
// below rather than presented as official, per the research report.
// ----------------------------------------------------------------------------
export type Combination = {
  code: string;
  name: string;
  description: string;
  careers: string[];
  verified: boolean;
};

export const COMBINATIONS: Combination[] = [
  {
    code: "PCB",
    name: "Physics, Chemistry, Biology",
    description:
      "The pre-medical and life-sciences pathway. Referenced in TAMISEMI Form V placement records for Malampaka, and consistent with the school's published ACSEE subject results.",
    careers: ["Medicine", "Pharmacy", "Nursing", "Biomedical Science", "Veterinary Science"],
    verified: true,
  },
  {
    code: "CBG",
    name: "Chemistry, Biology, Geography",
    description:
      "[PLACEHOLDER] Listed by a third-party education directory — not yet confirmed as currently active by the school office.",
    careers: ["Environmental Science", "Agriculture", "Public Health"],
    verified: false,
  },
  {
    code: "HGL",
    name: "History, Geography, English Language",
    description:
      "[PLACEHOLDER] Listed by a third-party education directory — not yet confirmed as currently active by the school office.",
    careers: ["Law", "Journalism", "Public Administration", "Education"],
    verified: false,
  },
  {
    code: "HGK",
    name: "History, Geography, Kiswahili",
    description:
      "[PLACEHOLDER] Listed by a third-party education directory — not yet confirmed as currently active by the school office.",
    careers: ["Education", "Media", "Translation", "Public Service"],
    verified: false,
  },
];

// O-Level subjects (Form I–IV). A complete, current, Malampaka-specific
// list was not reliably found during research — the subjects below are the
// nationally-common compulsory O-Level subjects taught at most Tanzanian
// government schools, offered here as a reasonable starting point ONLY.
// [PLACEHOLDER] Replace with the school's confirmed current list + electives.
export const OLEVEL_SUBJECTS = [
  "Kiswahili",
  "English Language",
  "History",
  "Geography",
  "Civics",
  "Biology",
  "Physics",
  "Chemistry",
  "Basic Mathematics",
];

// A-Level subjects (Form V–VI) — matches the subjects NECTA has actually
// examined for centre S0826 in ACSEE 2024/2025, with "General Studies"
// carried forward as "Historia ya Tanzania na Maadili" per the current
// curriculum.
export const ALEVEL_SUBJECTS = [
  "History",
  "Geography",
  "Kiswahili",
  "English Language",
  "Physics",
  "Chemistry",
  "Biology",
  "Basic Applied Mathematics",
  "Historia ya Tanzania na Maadili",
];

// ----------------------------------------------------------------------------
// Facilities — [PLACEHOLDER] generic descriptions/imagery until the school
// supplies real campus photos of each facility.
// ----------------------------------------------------------------------------
export const FACILITIES = [
  {
    title: "Science Laboratories",
    description: "[PLACEHOLDER] Laboratory facilities supporting Physics, Chemistry and Biology teaching.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Classrooms",
    description: "[PLACEHOLDER] Classrooms serving Form I through Form VI.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Library & Study Space",
    description: "[PLACEHOLDER] Study space supporting independent learning across O and A-Level subjects.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Sports Ground",
    description: "[PLACEHOLDER] Open grounds supporting athletics and team sports.",
    image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1600&auto=format&fit=crop",
  },
];

// ----------------------------------------------------------------------------
// Homepage hero photos — the slideshow behind the homepage title. Edit this
// list to change what's shown: add, remove, or reorder entries (first
// entry loads first). All real Malampaka photos for now; add more here as
// the school supplies them — no other file needs to change.
// ----------------------------------------------------------------------------
export const HERO_IMAGES = [
  {
    src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjl2KemF0ZdVRHY9g-nycnlPLqcUXkaRDvjf8Y29Iv1IDoP5r8pnT711a8-WzUdoLujrg4hv7nWe3spHNwR-kuR_X08B4S24xzgDVV6eO0x8WivNBm19VTLFNQgPOQMOTQIjP2mN2lLw1xx0tgR3mhiMcuVhn9iHUgLha_YQBs1F4XCTEzCHfJ_Zf0RzA/w610-h582/width_719.jpg",
    alt: "Malampaka Secondary School campus",
  },
  {
    src: "https://blogger.googleusercontent.com/img/a/AVvXsEg28Z1lcUVu6rlMsnPgseZh-UBUz698d6C_FyYi1YvJA79d_Z3xhXWE4ZBT07hpCHTiJOP7uqddLMbGVA_lCpe5AKOh076OsycDZONPfRJNAbT9ZRNmkEWJUxmtyDr7u8SMtrKoe8bRTWdrXieoSxEgWJhr8nwnwKhhhuTJtnIZrh0t5_QYLVsJReQzFg",
    alt: "Malampaka Secondary School students",
  },
  {
    src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpToaVufpF9qw7wskxardhyYJMiBgqsrsoZGlfp2XozgYF_Lygl-xIxpTuTkF6Wy9CoMYYVLQ2n70Ybhyphenhyphenw8tmUbhJgR-GLnqYs3sUAMjEGUqkuhhmzwgRY7-UP5rR4TjcQz6vXPWHvzl0O8YCo-7XScdzMUL1j3zKcHqooH0xJrdX7M2NX6Nhzc35nRw/s1600/PXL_20260224_084227367.PORTRAIT.jpg",
    alt: "Malampaka Secondary School campus",
  },
];

// ----------------------------------------------------------------------------
// Gallery — first 4 are real Malampaka photos from the school's own previous
// site; the rest are generic placeholders until more real photos are supplied.
// ----------------------------------------------------------------------------
export type GalleryImage = {
  id: string;
  category: "Campus" | "Students" | "Academics" | "Laboratory" | "Sports" | "Events";
  src: string;
  alt: string;
};

export const GALLERY: GalleryImage[] = [
  {
    id: "g1",
    category: "Campus",
    src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjl2KemF0ZdVRHY9g-nycnlPLqcUXkaRDvjf8Y29Iv1IDoP5r8pnT711a8-WzUdoLujrg4hv7nWe3spHNwR-kuR_X08B4S24xzgDVV6eO0x8WivNBm19VTLFNQgPOQMOTQIjP2mN2lLw1xx0tgR3mhiMcuVhn9iHUgLha_YQBs1F4XCTEzCHfJ_Zf0RzA/w610-h582/width_719.jpg",
    alt: "Malampaka Secondary School campus",
  },
  {
    id: "g2",
    category: "Students",
    src: "https://blogger.googleusercontent.com/img/a/AVvXsEg28Z1lcUVu6rlMsnPgseZh-UBUz698d6C_FyYi1YvJA79d_Z3xhXWE4ZBT07hpCHTiJOP7uqddLMbGVA_lCpe5AKOh076OsycDZONPfRJNAbT9ZRNmkEWJUxmtyDr7u8SMtrKoe8bRTWdrXieoSxEgWJhr8nwnwKhhhuTJtnIZrh0t5_QYLVsJReQzFg",
    alt: "Malampaka Secondary School students",
  },
  {
    id: "g3",
    category: "Campus",
    src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpToaVufpF9qw7wskxardhyYJMiBgqsrsoZGlfp2XozgYF_Lygl-xIxpTuTkF6Wy9CoMYYVLQ2n70Ybhyphenhyphenw8tmUbhJgR-GLnqYs3sUAMjEGUqkuhhmzwgRY7-UP5rR4TjcQz6vXPWHvzl0O8YCo-7XScdzMUL1j3zKcHqooH0xJrdX7M2NX6Nhzc35nRw/s1600/PXL_20260224_084227367.PORTRAIT.jpg",
    alt: "Malampaka Secondary School campus",
  },
  {
    id: "g4",
    category: "Academics",
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400&auto=format&fit=crop",
    alt: "[PLACEHOLDER] Students studying — to be replaced with a real Malampaka classroom photo",
  },
];

// ----------------------------------------------------------------------------
// School life pillars
// ----------------------------------------------------------------------------
export const SCHOOL_LIFE: { icon: IconName; title: string; description: string }[] = [
  { icon: "BookOpen", title: "Academics", description: "Teaching across O-Level and A-Level, Form I to Form VI." },
  { icon: "Trophy", title: "Sports", description: "[PLACEHOLDER] Athletics and team sports as part of school life." },
  { icon: "Users", title: "Clubs & Societies", description: "[PLACEHOLDER] Student-led clubs and interest groups." },
  { icon: "Star", title: "Leadership", description: "[PLACEHOLDER] Prefects and student leadership structures." },
  { icon: "Medal", title: "Competitions", description: "[PLACEHOLDER] Inter-school academic and sports competitions." },
];

// ----------------------------------------------------------------------------
// News — real announcements from the school's own previous site.
// ----------------------------------------------------------------------------
export const NEWS = [
  {
    id: "n1",
    slug: "form-vi-mahafali-2026",
    title: "Mahafali ya Form VI — 16 Aprili 2026",
    date: "16 April 2026",
    excerpt:
      "Tarehe rasmi ya mahafali ya Kidato cha Sita imetangazwa kutoka ofisi kuu. Wanafunzi na wazazi wanakumbushwa kukamilisha michango na maandalizi.",
    body:
      "Tarehe rasmi ya mahafali ya Kidato cha Sita kama ilivyotangazwa kutoka ofisi kuu ni 16/04/2026. Wanafunzi na wazazi wanakumbushwa kukamilisha michango husika na kujiandaa vyema kwa siku hiyo.",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjl2KemF0ZdVRHY9g-nycnlPLqcUXkaRDvjf8Y29Iv1IDoP5r8pnT711a8-WzUdoLujrg4hv7nWe3spHNwR-kuR_X08B4S24xzgDVV6eO0x8WivNBm19VTLFNQgPOQMOTQIjP2mN2lLw1xx0tgR3mhiMcuVhn9iHUgLha_YQBs1F4XCTEzCHfJ_Zf0RzA/w610-h582/width_719.jpg",
    category: "Events",
  },
  {
    id: "n2",
    slug: "csee-2025-hongera",
    title: "Hongera kwa Wahitimu wote wa CSEE 2025",
    date: "2025",
    excerpt: "Shule inawapongeza wanafunzi wote waliohitimu Kidato cha Nne (CSEE) mwaka 2025.",
    body: "Malampaka Secondary School inawapongeza wanafunzi wote waliohitimu Kidato cha Nne (CSEE) mwaka 2025.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
    category: "Results",
  },
  {
    id: "n3",
    slug: "utalii-wa-mafunzo-form-v",
    title: "Utalii wa Mafunzo — Form V Bwiru Girls, Simiyu",
    date: "[PLACEHOLDER date]",
    excerpt: "Wanafunzi wa Form V walifanya utalii wa mafunzo katika Shule ya Bwiru Girls.",
    body: "Wanafunzi wa Form V walifanya utalii wa mafunzo katika Shule ya Bwiru Girls kama sehemu ya mpango wa kujifunza nje ya darasa.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop",
    category: "School Life",
  },
];

// ----------------------------------------------------------------------------
// Testimonials — no real testimonials collected yet.
// ----------------------------------------------------------------------------
export const TESTIMONIALS = [
  {
    id: "t1",
    name: "[Placeholder Parent Name]",
    role: "Parent",
    quote: "[PLACEHOLDER] Testimonial to be collected from a Malampaka parent.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "t2",
    name: "[Placeholder Student Name]",
    role: "Form VI Graduate",
    quote: "[PLACEHOLDER] Testimonial to be collected from a Malampaka student.",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=300&auto=format&fit=crop",
  },
];

// ----------------------------------------------------------------------------
// Leadership — real names and photos from the school's own previous site.
// ----------------------------------------------------------------------------
export type LeadershipPerson = {
  name: string;
  role: string;
  group: "Administration" | "Heads of Department";
  photo?: string;
};

export const LEADERSHIP: LeadershipPerson[] = [
  {
    name: "Mwl. Malosha M. Pauline",
    role: "Head of School",
    group: "Administration",
    photo:
      "https://blogger.googleusercontent.com/img/a/AVvXsEg73URsQ7fhfrcxrkjcAfmVz6DvecwIjht2T4VlXCmOEYukM0-skThf-t98Ev9H3wBb-TwX35yaX7YSMeMzg2ZaZZVZOslQ-gbvgP4DWb8sP0uog50TAzEZwt8wb_ntwu53OBGyBfHPMyP-IglaymuCtQ_S3s_Rez694BqdbjxrSy1PY3UJojpBckfdnA",
  },
  {
    name: "Mwl. Fabian M. Jiles",
    role: "Deputy Head of School",
    group: "Administration",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgF4r2aXwC-YKyLLuRdYnOflAwiarcYuVf1Y7PKNgWUcFxCbSirLy8pODB67Gh2B2nTn9pXdrcqO-zGw1vkhn7NIjMnhzmQzzCTN2Y5Y_tUAn6iDYInzjHLL7zrxmrbp1Hha8eXOKOnkUycAbHgvJa9dpXIqEapecbDwjEasZf7bYoPt-T3U-x6OIVb2A/s320/Makamu%20(1).png",
  },
  {
    name: "Mwl. Sylivester Justo",
    role: "Head of Academic Department",
    group: "Heads of Department",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQtAmd_sSQj2r5ffvMXZ3pYJVsHPNqlx8Hzfl1Ohchp4F41sJKnt8MPv3YCAGYAEOVH1q7aRovaUQEQJXIIX2_scfGcvoJSm7eOQGgFiKopCNEueJYIMFd1SgO7422reCpNq9MBrCYVNddQvMaSn8uAc1qgTORRXizgOlWnHXrZKSizP4AzKPWm5Cr0A/s320/IMG_20260323_134104_114_1950366000__1_-removebg-preview.png",
  },
  {
    name: "Mwl. Samson Ashery",
    role: "Assistant Academic Master",
    group: "Heads of Department",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj4xxdDlgF-VEdkhUIfldWBex9ezqIRaVMV7AMUZv3zyM25jQ9Tst4BpF-L-dqBV15mxDpOigZDqLHw4Z6fwH4N7UcVjyBHqLHEHN5oEqAmMTPlVOd-vrL8z9_e-X6fKdcRL5Dcf8XbxnWMI7WaPcTFfkgXip3QtUYKbjjLTD_pY9HEC5XVftvgWz52KA/s320/IMG_20260323_133853_495_1549913070-removebg-preview.png",
  },
  {
    name: "Mwl. Mlimbila",
    role: "Head of Discipline",
    group: "Heads of Department",
  },
  {
    name: "Mwl. Adam",
    role: "Assistant Discipline Master",
    group: "Heads of Department",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFJDMOW-bjQGUv_e1nsvtcPBh0RToLs8nys3vr_vYC5O9s6NPYaXgILkYknEHjxYJUbbzEUJB8rb-KIA-jemYFz6R8D5j8WVylhVipt40Zlc3xbBX12hgBoERVJHmUfiVVIyK0qghypOt1woyMbJ-x4tZ7NZg_bD24AiLtZo5O7ZhHCPLiggvQ8bcR-A/s320/Nidhamu%20(1).png",
  },
];

// Teaching staff — real names, subjects and photos from the school's own
// previous site.
export type StaffMember = {
  name: string;
  subject: string;
  photo?: string;
};

export const STAFF: StaffMember[] = [
  {
    name: "Mwl. Joseph M. Sheli",
    subject: "Mathematics & ICT",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgmYeaVXnmzrZGEFAlhxiNHByN2tU5naD5kqWsDoZakwaebBivS_N9V5P8dY5wTXFQUkeI7GtzzbIrnFDRG7yTXZtNWmY9FNslVy-8To9Via1LRemgOEfyle0UbE1u5uiYKikulnWIty3-Skqdae71LLnEczJsqxFRfiIp_2N5N6_W2to9BVfkH3CFqlw/s320/image__1_-removebg-preview.png",
  },
  {
    name: "Mwl. John Alex Odalo",
    subject: "Physics & Chemistry",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCrsi_huKXHRbSjyQkyiRiOX6p2n1VChhNAibBnm5veVXW1daTc4lCUBuRLNKIRuF-Hv7bChSzFCOVrRwscf6LdNNlWkAVGSa1skdfgI5q612Zu9XYcLU6-pvNw3PAwMBwBHQ9zK-T3g-MkNHN1Ghai61dU-t4VA9wyVMSSDvvdv5P5y7hyphenhyphenpdxX3zVAA/s320/PXL_20251002_080616042.PORTRAIT__1_-removebg-preview.png",
  },
  {
    name: "Mwl. Geofrey B. Sigara",
    subject: "Mathematics & Economics",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgX5BCS2RqPwHhALHrHn8FvQeq-c3T8B30nHSf3DpJ6u1wKN5ye1Ug9nnjxpqvu0sxX4TENHWwN-jMiZZfrJnqT15d0g6qQLSyhyH6kF7XhFHweitrmPF6F8WmjV_su7RdReZ3qcSVgS6IL_ngLfZLfcHDOm3uxUg-IO6v6H4mWSCoUYs1f5Eu80pdFkQ/s320/PXL_20251002_080623302.PORTRAIT__1_-removebg-preview.png",
  },
  {
    name: "Madam Jenipher",
    subject: "English Language",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhOO3j9il44MeVzAHQxDR6L5EG3BRKbWNTZhiogOL8HgUYPcoJpVhEvTjV0DQ91Wjw4PVJNKJ7YnZpT4QBuJEtyUoR0olNUoFbrq22eAk7t5KtZURpxaiWEHkmhZ_RcaLyEsEaqoY7TBwOMiTY432ytiUOI4X5XmWsIm_barX55WRu781Z0IwvLCrjNlQ/s320/IMG_20260323_133919_141_-230160041__1_-removebg-preview.png",
  },
  {
    name: "Mwl. Lemy John",
    subject: "Physics & Chemistry",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhWujJRCKs-43lzH0K5JdQO5vIkF8i3MojIXeoOzGkT-uxNevlRsb6G0YWVuzEekoRJRzdFIarl6I890PxT_bUYmCDJiO8wpTDacPqK8IbrrOyBDv3AsVlukYm04igzp16qb8uZBOvHhCvo39jbjUp3So89MxF8cxVrhoZKO9wd1gr5_31d4ivoMcYzGA/s320/IMG_20260323_134335_396_-2034644084__1_-removebg-preview.png",
  },
  {
    name: "Mwl. Masunga B. Bundala",
    subject: "Chemistry & Geography",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgdvqdKy3-BEAYatbsScV-WqZ9CECroqYk9xpFR-t_tkhf0fLFOZNPmMm3NDjGum5lBkxcM-VibipO2GmXNA6B8_AC8YLfGEOeqXX8DR3PWFxzIjxRTtltQkug-GEjeuPiMM_66Kl7fFdbWy5XeC_VmQlvg85CuVg8VygetcGD4ksMnKN6TVynK3hh88w/s320/IMG_20260323_134302_634_-2123785677__1_-removebg-preview.png",
  },
  {
    name: "Mwl. Fredrick Lucas Tarimo",
    subject: "English & Sport",
    photo:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6qn2sMIh6PVd1Epd_skoUS9Cg_IxfFbNkQRp7HfvzHBEu3ngK-TkXLsH4XLZ9rTUwIdW1DtTjh8j6SwjDTpy_Na5l8mXprgr9qOECK_xu7nA5e6H9reSKGNHCtvSbHBks48kxIIv-NkYi4mlhz2BDa5CetOwpVPAnCDxuxIlkSHW_L94vE-TPdlG_Yw/s320/IMG_20260323_134028_467_-1067100142__1_-removebg-preview.png",
  },
];
