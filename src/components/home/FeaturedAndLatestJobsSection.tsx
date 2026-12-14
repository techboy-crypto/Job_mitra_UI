"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { JobCard } from "@/components/jobs";
import { ButtonLink, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Job } from "@/types";

interface FeaturedAndLatestJobsSectionProps {
  featuredJobs: Job[];
  allLatestJobs: Job[];
}

const LATEST_FILTERS = [
  { id: "all", label: "All Recent" },
  { id: "Hybrid", label: "Hybrid" },
  { id: "Remote", label: "Remote" },
  { id: "On-site", label: "On-site" },
  { id: "Internship", label: "Internships" },
] as const;

type LatestFilterId = (typeof LATEST_FILTERS)[number]["id"];

export function FeaturedAndLatestJobsSection({
  featuredJobs,
  allLatestJobs,
}: FeaturedAndLatestJobsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<LatestFilterId>("all");

  const filteredLatest = useMemo(() => {
    const list = allLatestJobs.filter((job) => {
      if (selectedFilter === "all") return true;
      if (selectedFilter === "Internship") return job.jobType === "Internship";
      return job.workMode === selectedFilter;
    });
    return list.slice(0, 6);
  }, [allLatestJobs, selectedFilter]);

  return (
    <>
      {/* Featured Jobs Band */}
      <section className="bg-slate-50/75 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Handpicked Roles"
            title="Featured"
            highlight="Jobs"
            subtitle="Priority openings from verified Indian hiring teams with transparent LPA compensation ranges."
            action={
              <ButtonLink href="/jobs?sort=featured" variant="outline" size="sm" pill>
                View All Featured
                <ArrowRight className="h-3.5 w-3.5" />
              </ButtonLink>
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.slice(0, 6).map((job) => (
              <JobCard key={job.id} job={job} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Job Listings Band */}
      <section className="border-t border-slate-100 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Freshly Published"
            eyebrowVariant="emerald"
            title="Latest Job"
            highlight="Listings"
            subtitle="Filter the newest openings by work arrangement or jump directly into full search results."
            action={
              <ButtonLink href="/jobs" variant="primary" size="sm" pill>
                Browse All Jobs
                <ArrowRight className="h-3.5 w-3.5" />
              </ButtonLink>
            }
          />

          {/* Quick Work-Mode Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {LATEST_FILTERS.map((filter) => {
              const active = selectedFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedFilter(filter.id)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "border-blue-600 bg-blue-600 text-white shadow-xs"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {filteredLatest.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredLatest.map((job) => (
                <JobCard key={job.id} job={job} variant="grid" />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-sm font-medium text-slate-600">
                No jobs matched this filter in the current preview batch.
              </p>
              <button
                type="button"
                onClick={() => setSelectedFilter("all")}
                className="mt-3 text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                Show All Recent Jobs
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
