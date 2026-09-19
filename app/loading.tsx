import Image from "next/image";
import { SCHOOL } from "@/lib/data";

// Next.js shows this automatically while a route segment is loading —
// on every page navigation, and while a page's own data (e.g. /michango,
// /academics/results) is being fetched. No wiring needed elsewhere.
//
// Deliberately not a spinner: the logo itself "breathes" (a slow zoom in
// and out) while two soft rings ping outward from behind it, like a
// gentle radar pulse. `prefers-reduced-motion` already calms all
// animation site-wide (see app/globals.css), so this respects that too.
export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-navy-900">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-gold-500/20 animate-ping [animation-duration:2.2s]" />
        <span className="absolute inset-0 rounded-full bg-gold-500/15 animate-ping [animation-duration:2.2s] [animation-delay:0.7s]" />
        <span className="relative flex h-[72px] w-[72px] animate-breathe items-center justify-center overflow-hidden rounded-full bg-white shadow-premium">
          <Image src={SCHOOL.logo} alt={SCHOOL.name} fill priority className="object-contain p-3" sizes="72px" />
        </span>
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">{SCHOOL.shortName}</p>
    </div>
  );
}
