import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { DownloadsBody } from "@/components/sections/DownloadsBody";

export const metadata: Metadata = {
  title: "Downloads Centre",
  description: "Search and download joining instructions, the academic calendar and school policies.",
};

// Page purpose: "Where do I find official documents?" — one searchable
// centre instead of PDFs scattered across other pages.
export default function DownloadsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Downloads Centre"
          title="Forms, Policies & Documents"
          description="Search or filter by category to find joining instructions, the academic calendar and school policies."
          crumbs={[{ label: "Downloads" }]}
          image="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000&auto=format&fit=crop"
          imageAlt="Computer laboratory at Malampaka Secondary School"
        />
        <DownloadsBody />
      </main>
      <Footer />
    </>
  );
}
