import { Suspense } from "react";
import type { Metadata } from "next";
import { CandidatesDirectoryClient } from "@/components/candidates";
import { Footer, Header } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { PUBLIC_CANDIDATES } from "@/data";

export const metadata: Metadata = {
  title: "Recruiter Talent Pool & Candidate Directory | JobMitra",
  description:
    "Browse verified Indian software engineers, product designers, data analysts, and freshers open to interviews.",
};

function CandidatesFallback() {
  return (
    <div className="space-y-6">
      <div className="h-18 animate-pulse rounded-2xl bg-slate-100" />
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        <div className="h-80 animate-pulse rounded-2xl bg-slate-100 lg:col-span-3" />
        <div className="space-y-4 lg:col-span-9">
          <div className="h-44 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-44 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export default function CandidatesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Talent Directory" },
          ]}
          eyebrow="For Hiring Teams & Recruiters"
          title="Recruiter"
          highlight="Talent Pool"
          subtitle="Filter verified professionals and graduate freshers by notice period, skills, work mode, and location preference."
        />
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Suspense fallback={<CandidatesFallback />}>
              <CandidatesDirectoryClient initialCandidates={PUBLIC_CANDIDATES} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
