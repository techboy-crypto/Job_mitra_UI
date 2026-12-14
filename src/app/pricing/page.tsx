import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import { PageHero, PricingClient } from "@/components/shared";
import { getPricingPlans } from "@/services";

export const metadata: Metadata = {
  title: "Hiring Plans & Candidate Packages | JobMitra",
  description:
    "Compare transparent INR monthly and annual hiring plans for Indian employers and profile boost packages for job seekers.",
};

export default async function PricingPage() {
  const [employerPlans, candidatePlans] = await Promise.all([
    getPricingPlans("employer"),
    getPricingPlans("candidate"),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Hiring & Seeker Plans" },
          ]}
          eyebrow="Transparent INR Pricing"
          eyebrowVariant="emerald"
          title="Simple Plans for"
          highlight="Growing Teams & Talent"
          subtitle="Start hiring with flexible monthly slots or save 20% on annual plans with GST invoices included."
        />
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PricingClient
              employerPlans={employerPlans}
              candidatePlans={candidatePlans}
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
