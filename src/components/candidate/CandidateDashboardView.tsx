"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Eye,
  FilePlus2,
  MapPin,
  RefreshCw,
  Sparkles,
  UploadCloud,
  User,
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
  formatBackendJobType,
  formatBackendWorkMode,
  formatSalaryRange,
} from "@/lib/utils";
import { fetchCandidateDashboard, resolveBackendMediaUrl } from "@/services";
import type {
  BackendProfileData,
  CandidateDashboardResponseData,
} from "@/types";

function computeProfileReadiness(
  profile: BackendProfileData | null
): number | null {
  if (!profile) return null;
  const checks = [
    Boolean(profile.username),
    Boolean(profile.email),
    Boolean(profile.phone),
    Boolean(profile.profile_image),
    Boolean(profile.current_role),
    Boolean(profile.desired_role),
    Boolean(profile.current_city),
    Boolean(profile.preferred_city),
    profile.experience !== null && profile.experience !== undefined,
    profile.expected_salary !== null && profile.expected_salary !== undefined,
    Boolean(profile.resume),
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

export function CandidateDashboardView() {
  const {
    openToWork,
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
  } = useLiveBackendProfile("candidate");

  const [liveState, setLiveState] = useState<{
    token: string | null;
    data: CandidateDashboardResponseData | null;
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
    demoUser?.role === "candidate";

  useEffect(() => {
    if (!canLoadBackend || !authTokens?.access) return;

    let cancelled = false;
    const accessToken = authTokens.access;
    const refreshToken = authTokens.refresh;

    fetchCandidateDashboard(accessToken, refreshToken, updateAuthTokens).then(
      (res) => {
        if (cancelled) return;
        if (!res.ok || !res.data) {
          setLiveState({
            token: accessToken,
            data: null,
            error:
              res.error?.message ?? "Unable to load live candidate dashboard.",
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
      fetchCandidateDashboard(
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
          dashRes.error?.message ?? "Unable to load live candidate dashboard.",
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

  const displayUsername =
    liveProfile?.username ||
    liveData?.profile.username ||
    demoUser?.username ||
    demoUser?.name ||
    "Candidate";

  const fullName = liveProfile
    ? [liveProfile.first_name, liveProfile.last_name]
        .filter((part): part is string => Boolean(part && part.trim()))
        .join(" ")
        .trim()
    : "";

  const activeDesiredRole =
    liveProfile?.desired_role || liveData?.profile.desired_role || null;
  const activeCurrentRole =
    liveProfile?.current_role || liveData?.profile.current_role || null;
  const activePreferredCity =
    liveProfile?.preferred_city || liveData?.profile.preferred_city || null;
  const activeCurrentCity =
    liveProfile?.current_city || liveData?.profile.current_city || null;
  const hasResume = Boolean(
    liveProfile?.resume || liveData?.profile.has_resume
  );

  const computedProfileCompletion = computeProfileReadiness(liveProfile);
  const completionPct =
    liveData?.profile.profile_completion ?? computedProfileCompletion ?? 0;

  const isAnyLoading = loadingDashboard || loadingProfile;
  const combinedError = dashboardError || profileError;

  const displaySubtitle =
    liveProfile || liveData
      ? [
          fullName || null,
          activeDesiredRole || activeCurrentRole || "Job Seeker",
          activePreferredCity || activeCurrentCity || "Location not set",
        ]
          .filter(Boolean)
          .join(" · ")
      : isAnyLoading
        ? "Loading your backend profile and dashboard metrics..."
        : `${demoUser?.email ?? ""} · Connect Django backend to load live metrics`;

  return (
    <DashboardShell
      role="candidate"
      title={`Welcome back, ${displayUsername}`}
      subtitle={displaySubtitle}
      headerActions={
        <>
          <Button
            variant="secondary"
            size="sm"
            pill
            isLoading={isAnyLoading}
            onClick={() => {
              void handleManualRefresh();
              showToast("Refreshing candidate dashboard & profile...", "info");
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync API
          </Button>
          <ButtonLink href="/candidate/profile" variant="outline" size="sm" pill>
            My Profile
          </ButtonLink>
          <ButtonLink href="/candidate/resume/builder" variant="outline" size="sm" pill>
            <FilePlus2 className="h-3.5 w-3.5" />
            Build Resume
          </ButtonLink>
          <ButtonLink href="/jobs" variant="emerald" size="sm" pill>
            Browse Open Jobs
            <ArrowRight className="h-3.5 w-3.5" />
          </ButtonLink>
        </>
      }
    >
      {/* API Connection Status Banner */}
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
            {liveProfile?.email ?? liveData?.profile.email ?? demoUser?.email})
          </span>
          <Badge variant="emerald">@{displayUsername}</Badge>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs font-medium text-blue-900">
          Loading your authenticated JobMitra workspace...
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          tone="blue"
          label="Applied Roles"
          value={liveData ? liveData.stats.applied_count : "—"}
          icon={<Briefcase className="h-5 w-5" />}
        />
        <StatCard
          tone="purple"
          label="Saved Openings"
          value={liveData ? liveData.stats.saved_count : "—"}
          icon={<Bookmark className="h-5 w-5" />}
        />
        <StatCard
          tone="teal"
          label="Upcoming Interviews"
          value={liveData ? liveData.stats.upcoming_interviews_count : "—"}
          icon={<CalendarClock className="h-5 w-5" />}
        />
        <StatCard
          tone="orange"
          label="Profile Readiness"
          value={liveData || liveProfile ? `${completionPct}%` : "—"}
          icon={<Eye className="h-5 w-5" />}
        />
      </div>

      {/* Profile Strength + Account Details Snapshot */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card xl:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-900">
                Profile Strength &amp; Visibility
              </h2>
              <p className="text-xs text-slate-500">
                {openToWork
                  ? "Open to Work is active — verified employers can discover your profile."
                  : "Recruiter search visibility is currently paused."}
              </p>
            </div>
            <Badge variant={openToWork ? "emerald" : "amber"}>
              {liveData || liveProfile
                ? `${completionPct}% Complete`
                : "Sync Pending"}
            </Badge>
          </div>

          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all"
              style={{ width: `${completionPct}%` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Link
              href="/candidate/profile/edit"
              className="rounded-2xl border border-slate-200/75 bg-slate-50/75 p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <p className="text-xs font-bold text-slate-900">Target Role</p>
              <p className="mt-0.5 truncate text-[11px] text-slate-500">
                {activeDesiredRole || "Set desired role"}
              </p>
            </Link>
            <Link
              href="/candidate/profile/edit"
              className="rounded-2xl border border-slate-200/75 bg-slate-50/75 p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <p className="flex items-center gap-1 text-xs font-bold text-slate-900">
                <UploadCloud className="h-3.5 w-3.5 text-blue-600" />
                {hasResume ? "Resume On File" : "Upload Resume"}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {hasResume ? "Ready for quick apply" : "Add CV to boost match"}
              </p>
            </Link>
            <Link
              href="/candidate/profile"
              className="rounded-2xl border border-slate-200/75 bg-slate-50/75 p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <p className="text-xs font-bold text-slate-900">Preferred Hub</p>
              <p className="mt-0.5 truncate text-[11px] text-slate-500">
                {activePreferredCity || activeCurrentCity || "Set preferred city"}
              </p>
            </Link>
          </div>
        </div>

        {/* Account Profile Card (Powered by /profile/) */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card xl:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
              <User className="h-4 w-4 text-blue-600" />
              Profile Details
            </h2>
            <Link
              href="/candidate/profile"
              className="text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              Open Full Profile
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-3">
              <p className="font-semibold text-slate-400">Name</p>
              <p className="mt-0.5 truncate font-bold text-slate-900">
                {fullName || `@${displayUsername}`}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-3">
              <p className="font-semibold text-slate-400">Current Role</p>
              <p className="mt-0.5 truncate font-bold text-slate-900">
                {activeCurrentRole || "Not specified"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-3">
              <p className="font-semibold text-slate-400">Current City</p>
              <p className="mt-0.5 truncate font-bold text-slate-900">
                {activeCurrentCity || "Not specified"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-3">
              <p className="font-semibold text-slate-400">Expected CTC</p>
              <p className="mt-0.5 truncate font-bold text-slate-900">
                {liveProfile?.expected_salary !== null &&
                liveProfile?.expected_salary !== undefined
                  ? formatSalaryRange(liveProfile.expected_salary, null)
                  : "Not specified"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Applications & Interviews Split */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card xl:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Recent Applications
            </h2>
            <Link
              href="/candidate/applications"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              Manage Applications
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {loadingDashboard ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                Loading your applications from Django...
              </div>
            ) : !liveData ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center">
                <p className="text-xs font-semibold text-slate-700">
                  Unable to display applications while backend dashboard is offline.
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
            ) : liveData.recent_applications.length > 0 ? (
              liveData.recent_applications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <CompanyAvatar
                      initials={app.company_name.slice(0, 2).toUpperCase()}
                      color="#2563eb"
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm font-bold text-slate-900">
                        {app.job_title}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {app.company_name} · {app.city} ({app.work_mode}) ·{" "}
                        {formatSalaryRange(app.salary_min, app.salary_max)}
                      </p>
                      {app.stage_note && (
                        <p className="mt-1 text-[11px] font-medium text-slate-500">
                          {app.stage_note}
                        </p>
                      )}
                    </div>
                  </div>
                  <Badge variant={getStatusBadgeVariant(app.status_label)}>
                    {app.status_label}
                  </Badge>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  No applications submitted yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Explore verified openings across India and apply to start tracking progress.
                </p>
                <ButtonLink href="/jobs" variant="primary" size="sm" pill className="mt-3">
                  Browse Jobs
                </ButtonLink>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card xl:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Upcoming Interviews
            </h2>
            <Link
              href="/candidate/interviews"
              className="text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              Full Schedule
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {loadingDashboard ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                Loading interview schedule...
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
                    <Badge variant="emerald">{intv.scheduled_date}</Badge>
                    <span className="text-xs font-semibold text-blue-700">
                      {intv.scheduled_time}
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-sm font-bold text-slate-900">
                    {intv.job_title}
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    {intv.company_name} · {intv.round_name}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{intv.mode_label}</span>
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
                No upcoming interview rounds scheduled yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recommended Jobs */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-500" />
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Recommended for Your Profile
            </h2>
          </div>
          <ButtonLink href="/jobs" variant="outline" size="sm" pill>
            Explore All Jobs
          </ButtonLink>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          {`Matched against ${activeDesiredRole || "your target role"} & ${activePreferredCity || "India"}`}
        </p>

        {loadingDashboard ? (
          <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center text-xs text-slate-500">
            Fetching matched jobs from Django...
          </div>
        ) : !liveData ? (
          <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center text-xs text-slate-500">
            Job recommendations will load automatically when Django responds.
          </div>
        ) : liveData.recommended_jobs.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {liveData.recommended_jobs.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <CompanyAvatar
                      initials={computeInitials(job.company_name || job.title)}
                      imageUrl={resolveBackendMediaUrl(job.company_logo)}
                      alt={job.company_name}
                      color="#2563eb"
                      size="sm"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-sm font-bold text-slate-900">
                        {job.title}
                      </h3>
                      <p className="truncate text-xs text-slate-600">
                        {job.company_name} · {job.city}
                        {job.state ? `, ${job.state}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-1.5">
                    <Badge variant="blue">
                      {formatBackendJobType(job.job_type)}
                    </Badge>
                    <Badge variant="slate">
                      {formatBackendWorkMode(job.work_mode)}
                    </Badge>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-emerald-700">
                    {job.is_salary_disclosed
                      ? formatSalaryRange(
                          job.salary_min,
                          job.salary_max,
                          job.salary_currency
                        )
                      : "Salary not disclosed"}
                  </span>
                  <span className="text-slate-500">
                    {job.experience_min}–{job.experience_max} yrs ·{" "}
                    {job.vacancies}{" "}
                    {job.vacancies === 1 ? "opening" : "openings"}
                  </span>
                </div>
                {job.skills?.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {job.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="slate">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center text-xs text-slate-500">
            No published backend jobs matched yet — employers are actively adding roles.
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
