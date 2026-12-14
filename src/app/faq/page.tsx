import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import { FaqAccordionClient, PageHero } from "@/components/shared";
import { getFaqs } from "@/services";

export const metadata: Metadata = {
  title: "Frequently Asked Questions & Safety Policy | JobMitra",
  description:
    "Answers for Indian job seekers, freshers, and hiring managers covering free accounts, ATS resumes, job posting, GST billing, and candidate safety.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "FAQs & Safety" },
          ]}
          eyebrow="Clear Answers"
          title="Frequently Asked"
          highlight="Questions"
          subtitle="Browse common questions on candidate applications, fresher resume tools, employer verification, and GST invoices."
        />
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <FaqAccordionClient faqs={faqs} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
