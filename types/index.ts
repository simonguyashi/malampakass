export type NavLink = {
  label: string;
  href: string;
};

// Every value here MUST have a matching entry in the ICONS map of every
// component that renders one of these icons by name (WhyChooseUs.tsx,
// SchoolLife.tsx, QuickAccess.tsx, RoleSelector.tsx). Typing lib/data.ts
// and lib/nav.ts icon fields with this union turns a mismatch into a
// compile-time error instead of a silent runtime crash — see the postmortem
// note above lib/data.ts's VALUE_PILLARS export.
export type IconName =
  // components/sections/WhyChooseUs.tsx + SchoolLife.tsx
  | "GraduationCap"
  | "FlaskConical"
  | "Users"
  | "ShieldCheck"
  | "BookOpen"
  | "Trophy"
  | "Star"
  | "Lightbulb"
  | "Medal"
  // components/sections/home/QuickAccess.tsx
  | "Wallet"
  | "BarChart3"
  | "CalendarDays"
  | "NotebookPen"
  | "FileText"
  | "Download"
  | "Clock"
  | "Megaphone"
  | "Images"
  | "MapPin"
  | "Phone"
  // components/sections/home/RoleSelector.tsx
  | "Users2"
  | "Backpack"
  | "Info";
