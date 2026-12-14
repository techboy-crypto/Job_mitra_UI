"use client";

import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  Edit3,
  Globe,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  User,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import { Badge, Button, ButtonLink, CompanyAvatar } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { useLiveBackendProfile } from "@/lib/useLiveBackendProfile";
import { computeInitials } from "@/lib/utils";
import { resolveBackendMediaUrl } from "@/services";

export function EmployerProfileView() {
  const { demoUser, showToast } = usePortalState();
  const {
    canLoadBackend,
    liveProfile,
    liveError,
    loadingLive,
    refreshLiveProfile,
  } = useLiveBackendProfile("employer");

  const displayUsername =
    liveProfile?.username || demoUser?.username || demoUser?.name || "Employer";
  const displayCompanyName =
    liveProfile?.company_name ||
    demoUser?.companyName ||
    demoUser?.name ||
    displayUsername;
  const displayInitials = computeInitials(displayCompanyName);
  const logoUrl = liveProfile
    ? resolveBackendMediaUrl(
        liveProfile.company_logo || liveProfile.profile_image
      )
    : null;
  const contactName = liveProfile
    ? [liveProfile.first_name, liveProfile.last_name]
        .filter((part): part is string => Boolean(part && part.trim()))
        .join(" ")
        .trim() || liveProfile.username
    : displayUsername;

  return (
    <DashboardShell
      role="employer"
      title="Company Profile"
      subtitle="View and manage your verified company branding, recruiter identity, website, and office address."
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
                showToast("Refreshing employer profile...", "info");
              }}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync Profile
            </Button>
          )}
          <ButtonLink
            href="/employer/dashboard"
            variant="outline"
            size="sm"
            pill
          >
            Dashboard
          </ButtonLink>
          <ButtonLink
            href="/employer/profile/edit"
            variant="primary"
            size="sm"
            pill
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit Company Profile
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
            Live Employer Profile Synced ({liveProfile.email})
          </span>
          <Badge variant="emerald">@{liveProfile.username}</Badge>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs font-medium text-blue-900">
          Fetching your company profile from Django `/profile/`...
        </div>
      )}

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <CompanyAvatar
              initials={displayInitials}
              imageUrl={logoUrl}
              alt={displayCompanyName}
              color="#2563eb"
              size="lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="blue">
                  <CheckCircle2 className="h-3 w-3" />
                  Employer Account
                </Badge>
                {liveProfile?.designation && (
                  <Badge variant="emerald">{liveProfile.designation}</Badge>
                )}
              </div>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold text-slate-900">
                {displayCompanyName}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {contactName}
                {liveProfile?.designation ? ` · ${liveProfile.designation}` : ""}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  {liveProfile?.company_address || "Address not added"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-left sm:text-right">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
              Account Status
            </p>
            <p className="mt-0.5 font-heading text-lg font-extrabold text-slate-900">
              @{displayUsername}
            </p>
            <p className="text-xs font-medium text-slate-600">
              {liveProfile ? "JWT Profile Connected" : "Employer Workspace"}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Official Website
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-slate-800 sm:text-sm">
              <Globe className="h-4 w-4 shrink-0 text-blue-500" />
              {liveProfile?.company_website ? (
                <a
                  href={liveProfile.company_website}
                  target="_blank"
                  rel="noreferrer"
                  className="truncate text-blue-600 hover:underline"
                >
                  {liveProfile.company_website}
                </a>
              ) : (
                <span className="text-slate-500">Not added yet</span>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Recruiting Email
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-slate-800 sm:text-sm">
              <Mail className="h-4 w-4 shrink-0 text-blue-500" />
              <span className="truncate">
                {liveProfile?.email || demoUser?.email || ""}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">
              Contact Phone
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-slate-800 sm:text-sm">
              <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
              {liveProfile?.phone || "Not added yet"}
            </p>
          </div>
        </div>
      </div>

      {/* Recruiter Contact & Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
          <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
            <User className="h-5 w-5 text-blue-600" />
            Recruiter Contact Details
          </h3>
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
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4 sm:col-span-2">
              <p className="text-xs font-semibold text-slate-400">
                Designation / Role
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Briefcase className="h-4 w-4 text-emerald-500" />
                {liveProfile?.designation || "Not specified"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
          <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
            <Building2 className="h-5 w-5 text-blue-600" />
            Office Address &amp; Quick Actions
          </h3>
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4">
              <p className="text-xs font-semibold text-slate-400">
                Registered Company Address
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {liveProfile?.company_address ||
                  "Add your office address in Edit Company Profile."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ButtonLink
                href="/employer/profile/edit"
                variant="primary"
                size="sm"
                pill
              >
                Update Details
              </ButtonLink>
              <ButtonLink
                href="/employer/jobs/new"
                variant="emerald"
                size="sm"
                pill
              >
                Post a Job
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
