import { Suspense } from "react";
import type { Metadata } from "next";
import { CompaniesDirectoryClient } from "@/components/companies";
import { Footer, Header } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { COMPANIES } from "@/data";

export const metadata: Metadata = {
  title: "Explore Indian Companies Hiring Now | JobMitra",
  description:
    "Browse verified startups, product teams, GCCs, and enterprise employers actively hiring across India.",
};

function CompaniesFallback() {
  return (
    <div className="space-y-6">
      <div className="h-18 animate-pulse rounded-2xl bg-slate-100" />
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        <div className="h-80 animate-pulse rounded-2xl bg-slate-100 lg:col-span-3" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-9">
          <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export default function CompaniesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Companies" },
          ]}
          eyebrow="Verified Hiring Organizations"
          title="Explore"
          highlight="Companies"
          subtitle="Research company culture, engineering perks, office cities, and live openings before you apply."
        />
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Suspense fallback={<CompaniesFallback />}>
              <CompaniesDirectoryClient initialCompanies={COMPANIES} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
