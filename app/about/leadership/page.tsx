import type { Metadata } from "next";
import Image from "next/image";
import { UserCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { LEADERSHIP, STAFF } from "@/lib/data";

export const metadata: Metadata = {
  title: "Leadership & Staff",
  description: "Meet the Head of School, administration, heads of department and teaching staff at Malampaka Secondary School.",
};

const GROUPS = ["Administration", "Heads of Department"] as const;

function Avatar({ photo, name }: { photo?: string; name: string }) {
  if (photo) {
    return (
      <span className="relative mx-auto block h-16 w-16 overflow-hidden rounded-full border-2 border-navy-100">
        <Image src={photo} alt={name} fill className="object-cover" sizes="64px" />
      </span>
    );
  }
  return (
    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy-100 text-navy-600">
      <UserCircle2 size={30} />
    </span>
  );
}

// Page purpose: "Who leads and runs this school?" — the question a
// government officer verifies first, and a parent uses to judge legitimacy.
// Kept separate from /about because it is reference information (looked up
// once) rather than narrative (read once, top to bottom).
export default function LeadershipPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="About Malampaka"
          title="Leadership & Staff"
          description="Head of School, department leaders and teaching staff at Malampaka Secondary School."
          crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
          image="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2000&auto=format&fit=crop"
          imageAlt="Teacher leading a class at Malampaka Secondary School"
        />

        {GROUPS.map((group) => (
          <section key={group} className="border-t border-navy-50 py-14 first:border-t-0">
            <Container>
              <h2 className="font-heading text-xl font-bold text-navy-900">{group}</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {LEADERSHIP.filter((p) => p.group === group).map((person) => (
                  <div key={person.role} className="rounded-2xl border border-navy-100 bg-mist p-6 text-center">
                    <Avatar photo={person.photo} name={person.name} />
                    <p className="mt-4 text-sm font-bold text-navy-900">{person.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{person.role}</p>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        ))}

        <section className="border-t border-navy-50 py-14">
          <Container>
            <h2 className="font-heading text-xl font-bold text-navy-900">Teaching Staff</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STAFF.map((person) => (
                <div key={person.name} className="rounded-2xl border border-navy-100 bg-mist p-6 text-center">
                  <Avatar photo={person.photo} name={person.name} />
                  <p className="mt-4 text-sm font-bold text-navy-900">{person.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{person.subject}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-400">
              [Placeholder] This is not yet a complete staff list — more teachers will be added as confirmed by the school office.
            </p>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
