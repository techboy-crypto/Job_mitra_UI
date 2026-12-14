"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, ExternalLink, FileText, Search } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  ButtonLink,
  CompanyAvatar,
  Input,
  Tabs,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { Job, JobApplication } from "@/types";

interface CandidateApplicationsClientProps {
  initialApplications: JobApplication[];
  allJobs: Job[];
}

export function CandidateApplicationsClient({
  initialApplications,
  allJobs,
}: CandidateApplicationsClientProps) {
  const { appliedJobIds } = usePortalState();
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  // Include newly demo-applied jobs during current session alongside mock applications
  const combinedApplications = useMemo<JobApplication[]>(() => {
    const existingIds = new Set(initialApplications.map((a) => a.jobId));
    const newlyApplied: JobApplication[] = allJobs
      .filter((job) => appliedJobIds.includes(job.id) && !existingIds.has(job.id))
      .map((job) => ({
        id: `demo-app-${job.id}`,
        jobId: job.id,
        jobSlug: job.slug,
        jobTitle: job.title,
        companyName: job.companyName,
        companyInitials: job.companyInitials,
        companyAccent: job.companyAccent,
        location: `${job.location} · ${job.workMode}`,
        jobType: job.jobType,
        salaryDisplay: job.salaryDisplay,
        appliedAt: "Just now (Demo)",
        status: "Applied",
        stageNote: "Submitted in current browser demo session",
        recruiterName: job.recruiterName,
        resumeUsed: "Rohan_Sharma_FullStack_2026.pdf",
        coverNote: "Quick Apply submission from JobMitra preview.",
        timeline: [
          {
            step: "Application Submitted",
            date: "Just now",
            completed: true,
            detail: "Demo submission recorded for this browser session.",
          },
        ],
      }));

    return [...newlyApplied, ...initialApplications];
  }, [initialApplications, allJobs, appliedJobIds]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return combinedApplications.filter((app) => {
      if (statusFilter !== "all" && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.jobTitle.toLowerCase().includes(q) ||
        app.companyName.toLowerCase().includes(q) ||
        app.location.toLowerCase().includes(q)
      );
    });
  }, [combinedApplications, statusFilter, query]);

  return (
    <DashboardShell
      role="candidate"
      title="Applied Jobs"
      subtitle="Monitor recruiter reviews, interview progressions, and application timelines."
      headerActions={
        <ButtonLink href="/jobs" variant="primary" size="sm" pill>
          Find More Roles
        </ButtonLink>
      }
    >
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <Tabs
          items={[
            { id: "all", label: "All", count: combinedApplications.length },
            {
              id: "Interview Scheduled",
              label: "Interviews",
              count: combinedApplications.filter(
                (a) => a.status === "Interview Scheduled"
              ).length,
            },
            {
              id: "Shortlisted",
              label: "Shortlisted",
              count: combinedApplications.filter((a) => a.status === "Shortlisted")
                .length,
            },
            {
              id: "Under Review",
              label: "Under Review",
              count: combinedApplications.filter((a) => a.status === "Under Review")
                .length,
            },
          ]}
          activeId={statusFilter}
          onChange={setStatusFilter}
        />

        <div className="w-full sm:w-72">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by role or company..."
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((app) => {
            const isSeeded = initialApplications.some((a) => a.id === app.id);
            return (
              <article
                key={app.id}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card transition-colors hover:border-blue-200 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <CompanyAvatar
                      initials={app.companyInitials}
                      color={app.companyAccent}
                      size="md"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={getStatusBadgeVariant(app.status)}>
                          {app.status}
                        </Badge>
                        <Badge variant="slate">{app.jobType}</Badge>
                        <span className="text-xs font-medium text-slate-400">
                          Applied {app.appliedAt}
                        </span>
                      </div>

                      <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">
                        <Link
                          href={
                            isSeeded
                              ? `/candidate/applications/${app.id}`
                              : `/jobs/${app.jobSlug}`
                          }
                          className="hover:text-blue-600"
                        >
                          {app.jobTitle}
                        </Link>
                      </h2>
                      <p className="text-xs font-medium text-slate-600 sm:text-sm">
                        {app.companyName} · {app.location} · {app.salaryDisplay}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-blue-700">
                        Status update: {app.stageNote}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <FileText className="h-3.5 w-3.5 text-slate-400" />
                        CV submitted: {app.resumeUsed} · Recruiter: {app.recruiterName}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {isSeeded && (
                      <ButtonLink
                        href={`/candidate/applications/${app.id}`}
                        variant="primary"
                        size="sm"
                        pill
                      >
                        Application Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </ButtonLink>
                    )}
                    <ButtonLink
                      href={`/jobs/${app.jobSlug}`}
                      variant="outline"
                      size="sm"
                      pill
                    >
                      Job Post
                      <ExternalLink className="h-3.5 w-3.5" />
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
          <Briefcase className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
            No applications in this stage
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Clear filters or browse open positions across India to submit an application.
          </p>
        </div>
      )}
    </DashboardShell>
  );
}
