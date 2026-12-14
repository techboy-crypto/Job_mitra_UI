"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Eye,
  PauseCircle,
  PlayCircle,
  PlusCircle,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  Input,
  Tabs,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import {
  formatBackendJobStatus,
  formatBackendJobType,
  formatBackendWorkMode,
  formatSalaryRange,
} from "@/lib/utils";
import { fetchEmployerDashboard, updateEmployerJob } from "@/services";
import type {
  BackendJobStatus,
  EmployerDashboardJobSummaryDto,
} from "@/types";

export function EmployerJobsClient() {
  const router = useRouter();
  const {
    demoUser,
    authTokens,
    isBackendAuthenticated,
    isSessionReady,
    updateAuthTokens,
    showToast,
  } = usePortalState();

  const [state, setState] = useState<{
    token: string | null;
    jobs: EmployerDashboardJobSummaryDto[];
    error: string | null;
    refreshing: boolean;
  }>({
    token: null,
    jobs: [],
    error: null,
    refreshing: false,
  });

  const [statusTab, setStatusTab] = useState<"all" | BackendJobStatus>("all");
  const [query, setQuery] = useState("");
  const [lookupJobId, setLookupJobId] = useState("");
  const [updatingJobId, setUpdatingJobId] = useState<string | null>(null);

  const canLoadBackend =
    isSessionReady &&
    isBackendAuthenticated &&
    Boolean(authTokens?.access) &&
    demoUser?.role === "employer";

  useEffect(() => {
    if (!canLoadBackend || !authTokens?.access) return;

    let cancelled = false;
    const accessToken = authTokens.access;
    const refreshToken = authTokens.refresh;

    fetchEmployerDashboard(accessToken, refreshToken, updateAuthTokens).then(
      (res) => {
        if (cancelled) return;
        if (!res.ok || !res.data) {
          setState({
            token: accessToken,
            jobs: [],
            error:
              res.error?.message ?? "Unable to load your jobs from Django.",
            refreshing: false,
          });
          return;
        }
        setState({
          token: accessToken,
          jobs: res.data.recent_jobs,
          error: null,
          refreshing: false,
        });
      }
    );

    return () => {
      cancelled = true;
    };
  }, [canLoadBackend, authTokens, updateAuthTokens]);

  const jobs = useMemo(
    () => (canLoadBackend ? state.jobs : []),
    [canLoadBackend, state.jobs]
  );
  const liveError = canLoadBackend ? state.error : null;
  const loadingLive = Boolean(
    canLoadBackend &&
      authTokens?.access &&
      (state.refreshing ||
        (state.token !== authTokens.access && !liveError))
  );

  async function refreshJobs() {
    if (!authTokens?.access) return;
    const accessToken = authTokens.access;
    setState((prev) => ({ ...prev, refreshing: true, error: null }));
    const res = await fetchEmployerDashboard(
      accessToken,
      authTokens.refresh,
      updateAuthTokens
    );
    if (!res.ok || !res.data) {
      setState((prev) => ({
        ...prev,
        token: accessToken,
        error: res.error?.message ?? "Unable to load your jobs from Django.",
        refreshing: false,
      }));
      return;
    }
    setState({
      token: accessToken,
      jobs: res.data.recent_jobs,
      error: null,
      refreshing: false,
    });
  }

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return jobs.filter((job) => {
      if (statusTab !== "all" && job.status !== statusTab) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.city.toLowerCase().includes(q) ||
        job.state.toLowerCase().includes(q) ||
        job.id.toLowerCase().includes(q)
      );
    });
  }, [jobs, statusTab, query]);

  const handleToggleStatus = async (job: EmployerDashboardJobSummaryDto) => {
    if (!authTokens?.access || updatingJobId) return;
    const nextStatus: BackendJobStatus =
      job.status === "published" ? "closed" : "published";

    setUpdatingJobId(job.id);
    const res = await updateEmployerJob(
      job.id,
      { status: nextStatus },
      authTokens.access,
      authTokens.refresh,
      updateAuthTokens
    );
    setUpdatingJobId(null);

    if (!res.ok || !res.data) {
      showToast(res.error?.message ?? "Unable to update job status.", "warning");
      return;
    }

    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((item) =>
        item.id === job.id ? { ...item, status: nextStatus } : item
      ),
    }));
    showToast(
      `Set "${job.title}" to ${formatBackendJobStatus(nextStatus)}.`,
      "success"
    );
  };

  const handleLookupById = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupJobId.trim();
    if (!cleaned) {
      showToast("Enter a Job UUID to view its details.", "warning");
      return;
    }
    router.push(`/employer/jobs/${encodeURIComponent(cleaned)}`);
  };

  return (
    <DashboardShell
      role="employer"
      title="Manage Jobs"
      subtitle="View, edit, publish, or inspect your posted requisitions from Django."
      headerActions={
        <>
          <Button
            variant="secondary"
            size="sm"
            pill
            isLoading={loadingLive}
            onClick={() => {
              void refreshJobs();
              showToast("Refreshing employer jobs...", "info");
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync API
          </Button>
          <ButtonLink href="/employer/jobs/new" variant="emerald" size="sm" pill>
            <PlusCircle className="h-3.5 w-3.5" />
            Post a Job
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
              void refreshJobs();
            }}
          >
            Retry
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Synced with Django Employer Jobs ({jobs.length} loaded)
          </span>
          <Badge variant="emerald">Live API</Badge>
        </div>
      )}

      {/* Quick Open by Job ID (GET /jobs/<id>/) */}
      <form
        onSubmit={handleLookupById}
        className="flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center"
      >
        <div className="min-w-0 flex-1">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={lookupJobId}
            onChange={(e) => setLookupJobId(e.target.value)}
            placeholder="Lookup any job by UUID (calls GET /jobs/<id>/)..."
          />
        </div>
        <Button type="submit" variant="primary" size="sm" pill>
          <Eye className="h-3.5 w-3.5" />
          Open Job by ID
        </Button>
      </form>

      {/* Filter Tabs + Text Filter */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <Tabs
          items={[
            { id: "all", label: "All", count: jobs.length },
            {
              id: "published",
              label: "Published",
              count: jobs.filter((j) => j.status === "published").length,
            },
            {
              id: "draft",
              label: "Drafts",
              count: jobs.filter((j) => j.status === "draft").length,
            },
            {
              id: "closed",
              label: "Closed",
              count: jobs.filter((j) => j.status === "closed").length,
            },
          ]}
          activeId={statusTab}
          onChange={(val) => setStatusTab(val as "all" | BackendJobStatus)}
        />

        <div className="w-full sm:w-72">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter title, city, ID..."
          />
        </div>
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {loadingLive && jobs.length === 0 ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center text-sm text-slate-500 shadow-card">
            Loading your job requisitions from Django...
          </div>
        ) : (
          filtered.map((job) => {
            const statusText = formatBackendJobStatus(job.status);
            return (
              <article
                key={job.id}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={getStatusBadgeVariant(
                          job.status === "published" ? "Active" : statusText
                        )}
                      >
                        {statusText}
                      </Badge>
                      <Badge variant="slate">
                        {formatBackendJobType(job.job_type)}
                      </Badge>
                      <Badge variant="blue">
                        {formatBackendWorkMode(job.work_mode)}
                      </Badge>
                    </div>

                    <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">
                      <Link
                        href={`/employer/jobs/${job.id}`}
                        className="hover:text-blue-600"
                      >
                        {job.title}
                      </Link>
                    </h2>
                    <p className="text-xs font-medium text-slate-600 sm:text-sm">
                      {job.city}
                      {job.state ? `, ${job.state}` : ""} ·{" "}
                      {formatSalaryRange(
                        job.salary_min,
                        job.salary_max,
                        job.salary_currency
                      )}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                        <Users className="h-3.5 w-3.5 text-blue-500" />
                        {job.applicants_count} applicants ({job.shortlisted_count}{" "}
                        shortlisted)
                      </span>
                      <span className="truncate text-[11px] text-slate-400">
                        ID: {job.id}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <ButtonLink
                      href={`/employer/jobs/${job.id}`}
                      variant="secondary"
                      size="sm"
                      pill
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </ButtonLink>
                    <ButtonLink
                      href={`/employer/jobs/${job.id}/edit`}
                      variant="outline"
                      size="sm"
                      pill
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit Job
                    </ButtonLink>
                    <Button
                      variant="ghost"
                      size="sm"
                      pill
                      isLoading={updatingJobId === job.id}
                      onClick={() => {
                        void handleToggleStatus(job);
                      }}
                    >
                      {job.status === "published" ? (
                        <>
                          <PauseCircle className="h-3.5 w-3.5" />
                          Close
                        </>
                      ) : (
                        <>
                          <PlayCircle className="h-3.5 w-3.5 text-emerald-600" />
                          Publish
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })
        )}

        {!loadingLive && filtered.length === 0 && (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
            <p className="font-heading text-base font-bold text-slate-900">
              {jobs.length === 0
                ? "You haven't posted any jobs yet"
                : "No job listings match your filter"}
            </p>
            <ButtonLink
              href="/employer/jobs/new"
              variant="emerald"
              pill
              className="mt-4"
            >
              Post a New Job
            </ButtonLink>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
