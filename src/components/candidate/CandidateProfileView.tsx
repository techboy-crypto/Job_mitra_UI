"use client";

import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import { Badge, Button, ButtonLink, CompanyAvatar } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { useLiveBackendProfile } from "@/lib/useLiveBackendProfile";
import { computeInitials, formatSalaryRange } from "@/lib/utils";
import { resolveBackendMediaUrl } from "@/services";

export function CandidateProfileView() {
  const { demoUser, openToWork, showToast } = usePortalState();
  const {
    canLoadBackend,
    liveProfile,
    liveError,
    loadingLive,
    refreshLiveProfile,
  } = useLiveBackendProfile("candidate");

  const displayUsername =
    liveProfile?.username || demoUser?.username || demoUser?.name || "Candidate";

  const fullName = liveProfile
    ? [liveProfile.first_name, liveProfile.last_name]
        .filter((part): part is string => Boolean(part && part.trim()))
        .join(" ")
        .trim() || liveProfile.username
    : demoUser?.name || displayUsername;

  const displayInitials = computeInitials(fullName);

  const displayHeadline = liveProfile
    ? [liveProfile.desired_role, liveProfile.current_role]
        .filter((v, idx, arr) => Boolean(v && v.trim()) && arr.indexOf(v) === idx)
        .join(" · ") || "Job Seeker"
    : loadingLive
      ? "Loading your backend profile..."
      : "Job Seeker Profile";

  const displayLocation =
    liveProfile?.current_city || liveProfile?.preferred_city || "Not set";
  const displayEmail = liveProfile?.email || demoUser?.email || "";
  const displayPhone = liveProfile?.phone || "Not added yet";
  const avatarUrl = liveProfile
    ? resolveBackendMediaUrl(liveProfile.profile_image)
    : null;
  const resumeUrl = liveProfile
    ? resolveBackendMediaUrl(liveProfile.resume)
    : null;

  return (
    <DashboardShell
      role="candidate"
      title="My Profile"
      subtitle="View and manage how your details, target role, compensation, and resume appear to recruiters."
      headerActions={
        <>
          {canLoadBackend && (
            <Button
              variant="secondary"
              size="sm"
              pill
              isLoading={loadingLive}
              onClick={() => {
                void refreshLiveProfile();
                showToast("Refreshing profile from backend...", "info");
              }}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync Profile
            </Button>
          )}
          <ButtonLink
            href="/candidate/dashboard"
            variant="outline"
            size="sm"
            pill
          >
            Dashboard
          </ButtonLink>
          <ButtonLink href="/candidate/profile/edit" variant="primary" size="sm" pill>
            <Edit3 className="h-3.5 w-3.5" />
            Edit Profile
          </ButtonLink>
        </>
      }
    >
      {/* API Sync Banner */}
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
              void refreshLiveProfile();
            }}
          >
            Retry
          </Button>
        </div>
      ) : liveProfile ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Live Profile Synced ({liveProfile.email})
          </span>
          <Badge variant="emerald">@{liveProfile.username}</Badge>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs font-medium text-blue-900">
          Fetching your profile from Django `/profile/`...
        </div>
      )}

      {/* Profile Hero Summary Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <CompanyAvatar
              initials={displayInitials}
              imageUrl={avatarUrl}
              alt={fullName}
              color="#2563eb"
              size="lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={openToWork ? "emerald" : "slate"}>
                  {openToWork ? "Open to Work" : "Discovery Paused"}
                </Badge>
                <Badge variant="blue">Job Seeker</Badge>
                {liveProfile?.experience !== null &&
                  liveProfile?.experience !== undefined && (
                    <Badge variant="indigo">
                      {liveProfile.experience} yrs exp
                    </Badge>
                  )}
              </div>
              <h2 className="mt-2.5 flex items-center gap-2 font-heading text-2xl font-extrabold text-slate-900">
                <span>{fullName}</span>
                <CheckCircle2 className="h-5 w-5 text-blue-500" />
              </h2>
              <p className="text-sm font-semibold text-slate-700">
                {displayHeadline}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  {displayLocation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-blue-500" />
                  {displayEmail}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {displayPhone}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-left sm:text-right">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
              Expected Package
            </p>
            <p className="mt-0.5 flex items-center gap-1 font-heading text-lg font-extrabold text-slate-900 sm:justify-end">
              {liveProfile?.expected_salary !== null &&
              liveProfile?.expected_salary !== undefined
                ? formatSalaryRange(liveProfile.expected_salary, null)
                : "Not specified"}
            </p>
            <p className="text-[11px] text-slate-500">
              {liveProfile?.current_salary !== null &&
              liveProfile?.current_salary !== undefined
                ? `Current CTC: ${formatSalaryRange(liveProfile.current_salary, null)}`
                : "Update salary & experience in Edit Profile"}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
          <div>
            <p className="text-xs font-semibold text-slate-400">Username</p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              @{displayUsername}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Current Role
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {liveProfile?.current_role || "Not specified"}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Desired Role
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {liveProfile?.desired_role || "Not specified"}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Preferred City
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {liveProfile?.preferred_city || "Not specified"}
            </p>
          </div>
        </div>
      </div>

      {/* Career Details & Resume Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Career &amp; Compensation Details
            </h3>
            <Link
              href="/candidate/profile/edit"
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Update Details
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
              <p className="text-xs font-semibold text-slate-400">First Name</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {liveProfile?.first_name || "Not added"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
              <p className="text-xs font-semibold text-slate-400">Last Name</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {liveProfile?.last_name || "Not added"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
              <p className="text-xs font-semibold text-slate-400">
                Total Experience
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {liveProfile?.experience !== null &&
                liveProfile?.experience !== undefined
                  ? `${liveProfile.experience} years`
                  : "Not specified"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
              <p className="text-xs font-semibold text-slate-400">
                Current Salary
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {liveProfile?.current_salary !== null &&
                liveProfile?.current_salary !== undefined
                  ? formatSalaryRange(liveProfile.current_salary, null)
                  : "Not specified"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Resume / CV Document
            </h3>
            <Link
              href="/candidate/profile/edit"
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Upload / Replace
            </Link>
          </div>
          <div className="mt-4">
            {resumeUrl ? (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {liveProfile?.resume?.split("/").pop() || "Uploaded Resume"}
                    </p>
                    <p className="text-xs text-slate-600">
                      Stored on your JobMitra account
                    </p>
                  </div>
                </div>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue-600 shadow-xs hover:bg-blue-50"
                >
                  View
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/75 p-5 text-center">
                <p className="text-xs font-semibold text-slate-600">
                  {loadingLive
                    ? "Checking uploaded resume..."
                    : "No resume uploaded to your backend profile yet."}
                </p>
                <ButtonLink
                  href="/candidate/profile/edit"
                  variant="outline"
                  size="sm"
                  pill
                  className="mt-3"
                >
                  Upload Resume Now
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
