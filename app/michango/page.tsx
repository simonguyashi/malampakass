import type { Metadata } from "next";
import { Wallet, Landmark, CalendarClock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { listContributions } from "@/lib/contributions";

export const metadata: Metadata = {
  title: "Michango",
  description: "Michango inayohitajika kwa sasa katika Malampaka Secondary School, pamoja na namba za akaunti za malipo.",
};

// Server component: reads straight from storage (no client fetch needed) so
// this page always shows the latest state the moment the admin saves a
// change — no cache to invalidate.
export const dynamic = "force-dynamic";

export default async function MichangoPage() {
  const all = await listContributions();
  const active = all.filter((c) => c.active);

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Malampaka"
          title="Michango ya Shule"
          description="Orodha ya michango inayohitajika kwa sasa. Kila mchango una namba yake ya akaunti — tumia jina la mtoto/mwanafunzi kama kumbukumbu unapolipa."
          crumbs={[{ label: "Michango" }]}
        />

        <section className="section-py">
          <Container>
            {active.length === 0 ? (
              <div className="rounded-2xl border border-navy-100 bg-mist p-10 text-center">
                <p className="text-sm font-semibold text-navy-900">Hakuna mchango unaohitajika kwa sasa.</p>
                <p className="mt-1 text-sm text-slate-500">Tazama tena baadaye au wasiliana na ofisi ya shule.</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {active.map((c) => (
                  <div key={c.id} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                    <h2 className="font-heading text-lg font-bold text-navy-900">{c.title}</h2>
                    {c.description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.description}</p>
                    )}

                    <div className="mt-5 space-y-3 rounded-xl bg-mist p-4">
                      {c.amount && (
                        <div className="flex items-start gap-3">
                          <Wallet size={16} className="mt-0.5 shrink-0 text-gold-600" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Kiasi</p>
                            <p className="text-sm font-bold text-navy-900">{c.amount}</p>
                          </div>
                        </div>
                      )}
                      <div className="flex items-start gap-3">
                        <Landmark size={16} className="mt-0.5 shrink-0 text-gold-600" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            {c.paymentMethod || "Njia ya Malipo"}
                          </p>
                          <p className="text-sm font-bold text-navy-900">{c.accountNumber}</p>
                          {c.accountName && <p className="text-xs text-slate-500">{c.accountName}</p>}
                        </div>
                      </div>
                      {c.deadline && (
                        <div className="flex items-start gap-3">
                          <CalendarClock size={16} className="mt-0.5 shrink-0 text-gold-600" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Mwisho wa Malipo</p>
                            <p className="text-sm font-bold text-navy-900">{c.deadline}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
