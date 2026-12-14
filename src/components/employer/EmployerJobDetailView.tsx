"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Briefcase,
  Calendar,
  CheckCircle2,
  Edit3,
  Globe,
  IndianRupee,
  MapPin,
  RefreshCw,
  Trash2,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import { Badge, Button, ButtonLink, getStatusBadgeVariant } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { useLiveBackendJob } from "@/lib/useLiveBackendJob";
import {
  formatBackendJobStatus,
  formatBackendJobType,
  formatBackendWorkMode,
  formatSalaryRange,
} from "@/lib/utils";
import { deleteEmployerJob, updateEmployerJob } from "@/services";
import type { BackendJobStatus } from "@/types";

interface EmployerJobDetailViewProps {
  jobId: string;
}

export function EmployerJobDetailView({ jobId }: EmployerJobDetailViewProps) {
  const router = useRouter();
  const { authTokens, updateAuthTokens, showToast } = usePortalState();
  const {
    liveJob,
    liveError,
    loadingLive,
    refreshLiveJob,
    applyUpdatedJob,
  } = useLiveBackendJob(jobId);

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (nextStatus: BackendJobStatus) => {
    if (!authTokens?.access || updatingStatus) return;
    setUpdatingStatus(true);
    const res = await updateEmployerJob(
      jobId,
      { status: nextStatus },
      authTokens.access,
      authTokens.refresh,
      updateAuthTokens
    );
    setUpdatingStatus(false);

    if (!res.ok || !res.data) {
      showToast(res.error?.message ?? "Unable to update job status.", "warning");
      return;
    }

    applyUpdatedJob(res.data);
    showToast(
      `Updated listing status to ${formatBackendJobStatus(res.data.status)}.`,
      "success"
    );
  };

  const handleDelete = async () => {
    if (!authTokens?.access || deleting) return;
    setDeleting(true);
    const res = await deleteEmployerJob(
      jobId,
      authTokens.access,
      authTokens.refresh,
      updateAuthTokens
    );
    setDeleting(false);

    if (!res.ok) {
      showToast(res.error?.message ?? "Failed to delete job.", "warning");
      setConfirmDelete(false);
      return;
    }

    showToast("Job listing deleted.", "info");
    router.push("/employer/jobs");
  };

  const statusLabel = formatBackendJobStatus(liveJob?.status);

  return (
    <DashboardShell
      role="employer"
      title={liveJob?.title || "Job Details"}
      subtitle={
        liveJob
          ? `${formatBackendJobType(liveJob.job_type)} · ${formatBackendWorkMode(liveJob.work_mode)} · ${liveJob.city}${liveJob.state ? `, ${liveJob.state}` : ""}`
          : "Inspect full job details fetched via Django GET /jobs/<id>/."
      }
      headerActions={
        <>
          <Button
            variant="secondary"
            size="sm"
            pill
            isLoading={loadingLive}
            onClick={() => {
              void refreshLiveJob();
              showToast("Refreshing job from backend...", "info");
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
          <ButtonLink href="/employer/jobs" variant="outline" size="sm" pill>
            Manage Jobs
          </ButtonLink>
          <ButtonLink
            href={`/employer/jobs/${jobId}/edit`}
            variant="primary"
            size="sm"
            pill
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit Job
          </ButtonLink>
        </>
      }
    >
      {liveError ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-xs font-medium text-rose-800 sm:text-sm"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            {liveError}
          </span>
          <Button
            variant="outline"
            size="sm"
            pill
            onClick={() => {
              void refreshLiveJob();
            }}
          >
            Retry
          </Button>
        </div>
      ) : liveJob ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-2.5 text-xs font-semibold text-emerald-800">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Loaded via Django GET /jobs/{liveJob.id}/
            </span>
            <Badge
              variant={getStatusBadgeVariant(
                liveJob.status === "published" ? "Active" : statusLabel
              )}
            >
              {statusLabel}
            </Badge>
          </div>

          {/* Overview Card */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={getStatusBadgeVariant(
                      liveJob.status === "published" ? "Active" : statusLabel
                    )}
                  >
                    {statusLabel}
                  </Badge>
                  <Badge variant="blue">
                    {formatBackendJobType(liveJob.job_type)}
                  </Badge>
                  <Badge variant="slate">
                    {formatBackendWorkMode(liveJob.work_mode)}
                  </Badge>
                </div>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-slate-900">
                  {liveJob.title}
                </h2>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    {liveJob.city}
                    {liveJob.state ? `, ${liveJob.state}` : ""},{" "}
                    {liveJob.country}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-blue-500" />
                    {liveJob.experience_min}–{liveJob.experience_max} yrs
                    experience
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-indigo-500" />
                    {liveJob.vacancies}{" "}
                    {liveJob.vacancies === 1 ? "vacancy" : "vacancies"}
                  </span>
                  {liveJob.application_deadline && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-amber-500" />
                      Deadline: {liveJob.application_deadline}
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-left sm:text-right">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  Compensation
                </p>
                <p className="mt-0.5 flex items-center gap-1 font-heading text-lg font-extrabold text-slate-900 sm:justify-end">
                  <IndianRupee className="h-4 w-4 text-blue-600" />
                  {liveJob.is_salary_disclosed
                    ? formatSalaryRange(
                        liveJob.salary_min,
                        liveJob.salary_max,
                        liveJob.salary_currency
                      )
                    : "Not Disclosed"}
                </p>
                <p className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <Globe className="h-3 w-3" />
                  Currency: {liveJob.salary_currency || "INR"}
                </p>
              </div>
            </div>

            {liveJob.skills?.length > 0 && (
              <div className="mt-5 border-t border-slate-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Required Skills
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {liveJob.skills.map((skill) => (
                    <Badge key={skill} variant="blue">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 space-y-5 border-t border-slate-100 pt-5">
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-400">
                  Job Description
                </h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  {liveJob.description}
                </p>
              </div>

              {liveJob.responsibilities && (
                <div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-400">
                    Responsibilities
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {liveJob.responsibilities}
                  </p>
                </div>
              )}

              {liveJob.requirements && (
                <div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-400">
                    Requirements
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {liveJob.requirements}
                  </p>
                </div>
              )}
            </div>

            {/* Quick Status & Delete Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  Quick Status:
                </span>
                {(["published", "draft", "closed"] as BackendJobStatus[]).map(
                  (st) => (
                    <Button
                      key={st}
                      type="button"
                      size="sm"
                      pill
                      variant={liveJob.status === st ? "primary" : "outline"}
                      disabled={updatingStatus || liveJob.status === st}
                      onClick={() => {
                        void handleStatusChange(st);
                      }}
                    >
                      {formatBackendJobStatus(st)}
                    </Button>
                  )
                )}
              </div>

              <div>
                {!confirmDelete ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    pill
                    onClick={() => setConfirmDelete(true)}
                    className="border-rose-200 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Job
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      pill
                      isLoading={deleting}
                      onClick={() => {
                        void handleDelete();
                      }}
                      className="border-rose-500 bg-rose-600 text-white hover:bg-rose-700"
                    >
                      Confirm Delete
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      pill
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center text-sm text-slate-500 shadow-card">
          {loadingLive
            ? "Loading job details from Django..."
            : "Job details are unavailable."}
        </div>
      )}
    </DashboardShell>
  );
}
