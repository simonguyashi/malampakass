import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Contact as ContactBody } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Malampaka Secondary School — phone, email, address, office hours and location map in Malampaka Ward, Maswa District Council.",
};

// Page purpose: "How do I reach the school?" — one question, one page.
export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Get in Touch"
          title="Visit or Contact Malampaka Secondary School"
          description="Our school office is ready to answer your questions."
          crumbs={[{ label: "Contact" }]}
          image="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2000&auto=format&fit=crop"
          imageAlt="Malampaka Secondary School boarding facilities"
        />
        <ContactBody />
      </main>
      <Footer />
    </>
  );
}
