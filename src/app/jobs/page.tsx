import { Suspense } from "react";
import type { Metadata } from "next";
import { JobsDirectoryClient } from "@/components/jobs";
import { Footer, Header } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { JOBS } from "@/data";

export const metadata: Metadata = {
  title: "Browse Jobs & Search Results | JobMitra",
  description:
    "Search and filter verified software, product, data, finance, and fresher jobs across India's top tech hubs.",
};

function JobsDirectoryFallback() {
  return (
    <div className="space-y-6">
      <div className="h-18 animate-pulse rounded-2xl bg-slate-100" />
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        <div className="h-96 animate-pulse rounded-2xl bg-slate-100 lg:col-span-3" />
        <div className="space-y-4 lg:col-span-9">
          <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-44 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-44 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Browse Jobs" },
          ]}
          eyebrow="Verified Indian Openings"
          title="Explore"
          highlight="Job Listings"
          subtitle="Filter roles by title, skills, INR CTC package, work mode, experience level, or fresher eligibility."
        />
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Suspense fallback={<JobsDirectoryFallback />}>
              <JobsDirectoryClient initialJobs={JOBS} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
