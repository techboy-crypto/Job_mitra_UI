"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  UserCheck,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  CompanyAvatar,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { JobApplication } from "@/types";

interface ApplicationDetailClientProps {
  application: JobApplication;
}

export function ApplicationDetailClient({
  application,
}: ApplicationDetailClientProps) {
  const { showToast } = usePortalState();
  const [status, setStatus] = useState(application.status);

  const handleWithdraw = () => {
    setStatus("Archived");
    showToast(
      `Demo application for "${application.jobTitle}" marked as Archived.`,
      "info"
    );
  };

  return (
    <DashboardShell
      role="candidate"
      title="Application Details"
      subtitle={`${application.jobTitle} at ${application.companyName}`}
      headerActions={
        <ButtonLink href="/candidate/applications" variant="outline" size="sm" pill>
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Applied Jobs
        </ButtonLink>
      }
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <CompanyAvatar
              initials={application.companyInitials}
              color={application.companyAccent}
              size="lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={getStatusBadgeVariant(status)}>{status}</Badge>
                <Badge variant="slate">{application.jobType}</Badge>
                <span className="text-xs text-slate-500">
                  Applied on {application.appliedAt}
                </span>
              </div>
              <h2 className="mt-2 font-heading text-xl font-extrabold text-slate-900">
                {application.jobTitle}
              </h2>
              <p className="text-sm font-medium text-slate-600">
                {application.companyName} · {application.location} ·{" "}
                {application.salaryDisplay}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <ButtonLink
              href={`/jobs/${application.jobSlug}`}
              variant="outline"
              size="sm"
              pill
            >
              View Job Post
              <ExternalLink className="h-3.5 w-3.5" />
            </ButtonLink>
            {status !== "Archived" && (
              <Button variant="danger" size="sm" pill onClick={handleWithdraw}>
                Withdraw (Demo)
              </Button>
            )}
          </div>
        </div>

        {/* Hiring Timeline */}
        <div className="mt-6">
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Application Progress Timeline
          </h3>
          <div className="mt-4 space-y-4">
            {application.timeline.map((item) => (
              <div
                key={item.step}
                className={cn(
                  "flex items-start gap-4 rounded-2xl border p-4",
                  item.completed
                    ? "border-emerald-200/80 bg-emerald-50/45"
                    : "border-slate-200 bg-slate-50/70"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    item.completed
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-200 text-slate-600"
                  )}
                >
                  {item.completed ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-heading text-sm font-bold text-slate-900">
                      {item.step}
                    </p>
                    <span className="text-xs font-semibold text-slate-500">
                      {item.date}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submission Snapshot */}
        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <FileText className="h-4 w-4 text-blue-600" />
              Submitted Resume &amp; Cover Note
            </p>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {application.resumeUsed}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              &ldquo;{application.coverNote}&rdquo;
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <UserCheck className="h-4 w-4 text-emerald-600" />
              Recruiting Contact &amp; Notes
            </p>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {application.recruiterName} ({application.companyName})
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {application.stageNote}
            </p>
            <div className="mt-3">
              <ButtonLink
                href="/candidate/messages"
                variant="outline"
                size="sm"
                pill
              >
                Open Recruiter Messages
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
