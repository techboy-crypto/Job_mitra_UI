"use client";

import React, { useMemo, useState } from "react";
import { Bookmark, Search } from "lucide-react";
import { JobCard } from "@/components/jobs";
import { DashboardShell } from "@/components/layout";
import { ButtonLink, Input } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { Job } from "@/types";

interface CandidateSavedJobsClientProps {
  allJobs: Job[];
}

export function CandidateSavedJobsClient({
  allJobs,
}: CandidateSavedJobsClientProps) {
  const { savedJobIds } = usePortalState();
  const [query, setQuery] = useState("");

  const savedJobs = useMemo(() => {
    const q = query.toLowerCase().trim();
    return allJobs.filter((job) => {
      if (!savedJobIds.includes(job.id)) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q)
      );
    });
  }, [allJobs, savedJobIds, query]);

  return (
    <DashboardShell
      role="candidate"
      title="Saved Jobs"
      subtitle="Shortlisted openings synced with bookmark actions across JobMitra."
      headerActions={
        <ButtonLink href="/jobs" variant="outline" size="sm" pill>
          Browse More Openings
        </ButtonLink>
      }
    >
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-base font-bold text-slate-900">
            {savedJobIds.length} {savedJobIds.length === 1 ? "Role" : "Roles"} Saved
          </p>
          <p className="text-xs text-slate-500">
            Click the bookmark icon on any card to add or remove roles anytime.
          </p>
        </div>
        <div className="w-full sm:w-72">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter saved openings..."
          />
        </div>
      </div>

      {savedJobs.length > 0 ? (
        <div className="space-y-4">
          {savedJobs.map((job) => (
            <JobCard key={job.id} job={job} variant="list" />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
          <Bookmark className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
            {savedJobIds.length === 0
              ? "No saved openings yet"
              : "No saved roles match your filter"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Explore openings and bookmark roles you want to review before applying.
          </p>
          <ButtonLink href="/jobs" variant="primary" pill className="mt-5">
            Explore Verified Jobs
          </ButtonLink>
        </div>
      )}
    </DashboardShell>
  );
}
