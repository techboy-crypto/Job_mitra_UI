"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  PlusCircle,
  RefreshCw,
  UserCheck,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  CompanyAvatar,
  StatCard,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { useLiveBackendProfile } from "@/lib/useLiveBackendProfile";
import {
  computeInitials,
  formatBackendJobStatus,
  formatBackendJobType,
  formatBackendWorkMode,
  formatSalaryRange,
} from "@/lib/utils";
import { fetchEmployerDashboard } from "@/services";
import type { EmployerDashboardResponseData } from "@/types";

export function EmployerDashboardView() {
  const {
    demoUser,
    authTokens,
    isBackendAuthenticated,
    isSessionReady,
    updateAuthTokens,
    showToast,
  } = usePortalState();

  const {
    liveProfile,
    liveError: profileError,
    loadingLive: loadingProfile,
    refreshLiveProfile,
  } = useLiveBackendProfile("employer");

  const [liveState, setLiveState] = useState<{
    token: string | null;
    data: EmployerDashboardResponseData | null;
    error: string | null;
    refreshing: boolean;
  }>({
    token: null,
    data: null,
    error: null,
    refreshing: false,
  });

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
          setLiveState({
            token: accessToken,
            data: null,
            error:
              res.error?.message ?? "Unable to load live employer dashboard.",
            refreshing: false,
          });
          return;
        }
        setLiveState({
          token: accessToken,
          data: res.data,
          error: null,
          refreshing: false,
        });
      }
    );

    return () => {
      cancelled = true;
    };
  }, [canLoadBackend, authTokens, updateAuthTokens]);

  const liveData = canLoadBackend ? liveState.data : null;
  const dashboardError = canLoadBackend ? liveState.error : null;
  const loadingDashboard = Boolean(
    canLoadBackend &&
      authTokens?.access &&
      (liveState.refreshing ||
        (liveState.token !== authTokens.access && !dashboardError && !liveData))
  );

  async function handleManualRefresh() {
    if (!authTokens?.access) return;
    const accessToken = authTokens.access;
    setLiveState((prev) => ({ ...prev, refreshing: true, error: null }));

    const [dashRes] = await Promise.all([
      fetchEmployerDashboard(
        accessToken,
        authTokens.refresh,
        updateAuthTokens
      ),
      refreshLiveProfile(),
    ]);

    if (!dashRes.ok || !dashRes.data) {
      setLiveState((prev) => ({
        ...prev,
        token: accessToken,
        error:
          dashRes.error?.message ?? "Unable to load live employer dashboard.",
        refreshing: false,
      }));
      return;
    }

    setLiveState({
      token: accessToken,
      data: dashRes.data,
      error: null,
      refreshing: false,
    });
  }

  const activeCompanyName =
    liveProfile?.company_name ||
    liveData?.company.company_name ||
    demoUser?.companyName ||
    demoUser?.username ||
    demoUser?.name ||
    "Employer";

  const activeDesignation =
    liveProfile?.designation || liveData?.company.designation || "Hiring Team";
  const activeLocation =
    liveData?.company.hq_city || liveProfile?.company_address || "India";

  const isAnyLoading = loadingDashboard || loadingProfile;
  const combinedError = dashboardError || profileError;

  const activeSubtitle =
    liveProfile || liveData
      ? `${activeDesignation} · ${activeLocation}`
      : isAnyLoading
        ? "Loading your company profile and hiring metrics..."
        : `${demoUser?.email ?? ""} · Connect Django backend to load live metrics`;

  return (
    <DashboardShell
      role="employer"
      title={`${activeCompanyName} Dashboard`}
      subtitle={activeSubtitle}
      headerActions={
        <>
          <Button
            variant="secondary"
            size="sm"
            pill
            isLoading={isAnyLoading}
            onClick={() => {
              void handleManualRefresh();
              showToast("Refreshing employer dashboard & profile...", "info");
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync API
          </Button>
          <ButtonLink href="/employer/profile" variant="outline" size="sm" pill>
            Company Profile
          </ButtonLink>
          <ButtonLink href="/employer/jobs/new" variant="emerald" size="sm" pill>
            <PlusCircle className="h-3.5 w-3.5" />
            Post a Job
          </ButtonLink>
        </>
      }
    >
      {/* API Status Banner */}
      {combinedError ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-xs font-medium text-rose-800 sm:text-sm"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            {combinedError}
          </span>
          <Button
            variant="outline"
            size="sm"
            pill
            onClick={() => {
              void handleManualRefresh();
            }}
          >
            Retry
          </Button>
        </div>
      ) : liveData || liveProfile ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Live Django API Connected (
            {liveProfile?.email ?? liveData?.company.email ?? demoUser?.email})
          </span>
          <Badge variant="emerald">
            @{liveProfile?.username ?? demoUser?.username ?? "employer"}
          </Badge>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs font-medium text-blue-900">
          Loading your authenticated Employer workspace...
        </div>
      )}

      {/* Top Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          tone="blue"
          label="Open Jobs"
          value={liveData ? liveData.stats.open_jobs : "—"}
          icon={<Briefcase className="h-5 w-5" />}
        />
        <StatCard
          tone="purple"
          label="Total Applicants"
          value={liveData ? liveData.stats.total_applicants : "—"}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          tone="teal"
          label="Shortlisted"
          value={liveData ? liveData.stats.shortlisted_count : "—"}
          icon={<UserCheck className="h-5 w-5" />}
        />
        <StatCard
          tone="orange"
          label="Interviews"
          value={liveData ? liveData.stats.interviews_scheduled : "—"}
          icon={<CalendarClock className="h-5 w-5" />}
        />
      </div>

      {/* Active Jobs + Interview Pipeline */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card xl:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Active Requisitions
            </h2>
            <Link
              href="/employer/jobs"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              Manage All Jobs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {loadingDashboard ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                Loading your posted jobs from Django...
              </div>
            ) : !liveData ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center">
                <p className="text-xs font-semibold text-slate-700">
                  Unable to load requisitions while backend dashboard is offline.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  pill
                  className="mt-3"
                  onClick={() => {
                    void handleManualRefresh();
                  }}
                >
                  Retry Connection
                </Button>
              </div>
            ) : liveData.recent_jobs.length > 0 ? (
              liveData.recent_jobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={getStatusBadgeVariant(
                          job.status === "published"
                            ? "Active"
                            : formatBackendJobStatus(job.status)
                        )}
                      >
                        {formatBackendJobStatus(job.status)}
                      </Badge>
                      <span className="text-xs text-slate-500">
                        {formatBackendJobType(job.job_type)} ·{" "}
                        {formatBackendWorkMode(job.work_mode)}
                      </span>
                    </div>
                    <Link
                      href={`/employer/jobs/${job.id}`}
                      className="mt-1.5 block truncate font-heading text-sm font-bold text-slate-900 hover:text-blue-600"
                    >
                      {job.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {job.city}
                      {job.state ? `, ${job.state}` : ""} ·{" "}
                      {formatSalaryRange(
                        job.salary_min,
                        job.salary_max,
                        job.salary_currency
                      )}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-xs">
                    <div className="text-right">
                      <p className="font-bold text-slate-900">
                        {job.applicants_count} applicants
                      </p>
                      <p className="text-[11px] text-emerald-700">
                        {job.shortlisted_count} shortlisted
                      </p>
                    </div>
                    <ButtonLink
                      href={`/employer/jobs/${job.id}/edit`}
                      variant="outline"
                      size="sm"
                      pill
                    >
                      Edit
                    </ButtonLink>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  No job requisitions posted yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Create your first opening in Django to start receiving applications.
                </p>
                <ButtonLink
                  href="/employer/jobs/new"
                  variant="emerald"
                  size="sm"
                  pill
                  className="mt-3"
                >
                  Post Your First Job
                </ButtonLink>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Panel Schedule */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card xl:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Interview Pipeline
            </h2>
            <Link
              href="/employer/interviews"
              className="text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              View Schedule
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {loadingDashboard ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                Loading interviews...
              </div>
            ) : !liveData ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                Interview schedule will appear once Django connects.
              </div>
            ) : liveData.upcoming_interviews.length > 0 ? (
              liveData.upcoming_interviews.map((intv) => (
                <div
                  key={intv.id}
                  className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={getStatusBadgeVariant(intv.status_label)}>
                      {intv.status_label}
                    </Badge>
                    <span className="text-xs font-semibold text-blue-700">
                      {intv.scheduled_date} · {intv.scheduled_time}
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-sm font-bold text-slate-900">
                    {intv.candidate_username} — {intv.round_name}
                  </p>
                  <p className="text-xs text-slate-600">{intv.job_title}</p>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    {intv.mode_label}
                    {intv.interviewer_name ? ` · ${intv.interviewer_name}` : ""}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                No interviews scheduled yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Applicants */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Latest Candidate Applications
            </h2>
            <p className="text-xs text-slate-500">
              Review applicants and move shortlisted candidates through your pipeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/employer/shortlisted" variant="secondary" size="sm" pill>
              Shortlisted Queue
            </ButtonLink>
            <ButtonLink href="/employer/applicants" variant="outline" size="sm" pill>
              All Applicants
            </ButtonLink>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {loadingDashboard ? (
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center text-xs text-slate-500 md:col-span-2">
              Loading candidate applications...
            </div>
          ) : !liveData ? (
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center text-xs text-slate-500 md:col-span-2">
              Candidate applications will appear once Django connects.
            </div>
          ) : liveData.recent_applicants.length > 0 ? (
            liveData.recent_applicants.map((appl) => (
              <article
                key={appl.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/75 bg-slate-50/65 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <CompanyAvatar
                      initials={computeInitials(appl.candidate_username)}
                      color="#2563eb"
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm font-bold text-slate-900">
                        {appl.candidate_username}
                      </p>
                      <p className="truncate text-xs text-slate-600">
                        {appl.job_title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {appl.current_city || "India"}
                        {appl.experience ? ` · ${appl.experience} yrs` : ""}
                        {appl.current_role ? ` · ${appl.current_role}` : ""}
                      </p>
                    </div>
                  </div>

                  <Badge variant={getStatusBadgeVariant(appl.status_label)}>
                    {appl.status_label}
                  </Badge>
                </div>
                {appl.resume_title && (
                  <p className="mt-3 border-t border-slate-200/70 pt-2.5 text-[11px] text-slate-500">
                    Resume: {appl.resume_title}
                  </p>
                )}
              </article>
            ))
          ) : (
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center text-xs text-slate-500 md:col-span-2">
              No incoming candidate applications yet.
            </div>
          )}
        </div>
      </div>

      {/* Employer Brand Summary */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-card sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <p className="flex items-center gap-1.5 font-heading text-base font-bold text-slate-900">
              <span>{activeCompanyName}</span>
              {liveData?.company.is_verified && (
                <CheckCircle2 className="h-4 w-4 text-blue-500" />
              )}
            </p>
            <p className="text-xs text-slate-600">
              {liveData
                ? `${liveData.company.team_size ? `${liveData.company.team_size} team · ` : ""}${liveData.stats.draft_jobs} draft requisitions`
                : liveProfile?.company_website || demoUser?.email || ""}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/employer/profile/edit" variant="outline" size="sm" pill>
            Edit Company Profile
          </ButtonLink>
          <ButtonLink href="/candidates" variant="outline" size="sm" pill>
            Search Public Talent Pool
          </ButtonLink>
        </div>
      </div>
    </DashboardShell>
  );
}
