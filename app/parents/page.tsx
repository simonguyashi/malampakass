import type { Metadata } from "next";
import { Megaphone, Users, FileStack } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { News } from "@/components/sections/News";

export const metadata: Metadata = {
  title: "Parents",
  description: "Announcements, meetings and downloads for parents and guardians at Malampaka Secondary School.",
};

export default function ParentsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Parents"
          title="Everything for Parents & Guardians"
          description="Announcements, meetings and communication — how to stay informed about your child's progress."
          crumbs={[{ label: "Parents" }]}
          image="https://images.unsplash.com/photo-1758270704113-9fb2ac81788f?q=80&w=1031&auto=format&fit=crop"
          imageAlt="School assembly event at Malampaka Secondary School"
        />

        <section id="announcements" className="scroll-mt-24 border-t border-navy-50 bg-mist">
          <div className="pt-14">
            <Container className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-600 text-white">
                <Megaphone size={20} />
              </span>
              <div>
                <h2 className="font-heading text-xl font-bold text-navy-900">Latest Announcements</h2>
                <p className="mt-1 text-sm text-slate-500">Recent school news relevant to parents.</p>
              </div>
            </Container>
          </div>
          <News limit={3} showHeading={false} />
        </section>

        <section id="meetings" className="scroll-mt-24 border-t border-navy-50 py-14">
          <Container className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-600 text-white">
                <Users size={20} />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-navy-900">Parent Meetings</h3>
                <p className="mt-1 text-sm text-slate-500">[Placeholder] Termly parent meeting dates will be posted here.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-600 text-white">
                <FileStack size={20} />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-navy-900">Progress Reports</h3>
                <p className="mt-1 text-sm text-slate-500">[Placeholder] Contact the school office to request your child&apos;s report.</p>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
