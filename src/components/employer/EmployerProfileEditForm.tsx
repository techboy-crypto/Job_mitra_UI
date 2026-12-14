"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, ImagePlus, Save } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  CompanyAvatar,
  FormField,
  Input,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { useLiveBackendProfile } from "@/lib/useLiveBackendProfile";
import { computeInitials } from "@/lib/utils";
import { resolveBackendMediaUrl, updateProfile } from "@/services";
import type { AuthUser, BackendProfileData } from "@/types";

interface EmployerDraftState {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company_name: string;
  designation: string;
  company_website: string;
  company_address: string;
}

function deriveEmployerBaseValues(
  liveProfile: BackendProfileData | null,
  sessionUser: AuthUser | null
): EmployerDraftState {
  if (liveProfile) {
    return {
      username: liveProfile.username ?? "",
      first_name: liveProfile.first_name ?? "",
      last_name: liveProfile.last_name ?? "",
      email: liveProfile.email ?? "",
      phone: liveProfile.phone ?? "",
      company_name: liveProfile.company_name ?? "",
      designation: liveProfile.designation ?? "",
      company_website: liveProfile.company_website ?? "",
      company_address: liveProfile.company_address ?? "",
    };
  }

  return {
    username: sessionUser?.username || sessionUser?.name || "",
    first_name: "",
    last_name: "",
    email: sessionUser?.email || "",
    phone: "",
    company_name: sessionUser?.companyName || "",
    designation: "",
    company_website: "",
    company_address: "",
  };
}

export function EmployerProfileEditForm() {
  const { demoUser, showToast } = usePortalState();
  const {
    canLoadBackend,
    liveProfile,
    liveError,
    loadingLive,
    refreshLiveProfile,
    applyUpdatedProfile,
    authTokens,
    updateAuthTokens,
  } = useLiveBackendProfile("employer");

  const [draft, setDraft] = useState<EmployerDraftState | null>(null);
  const [companyLogoFile, setCompanyLogoFile] = useState<File | null>(null);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const values = draft ?? deriveEmployerBaseValues(liveProfile, demoUser);

  const updateField = (field: keyof EmployerDraftState, value: string) => {
    setDraft((prev) => ({
      ...(prev ?? deriveEmployerBaseValues(liveProfile, demoUser)),
      [field]: value,
    }));
    setSavedNotice(null);
    if (errors[field] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        delete next.form;
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!values.username.trim()) {
      nextErrors.username = "Username is required.";
    }
    if (!values.company_name.trim()) {
      nextErrors.company_name = "Company name is required.";
    }
    if (values.phone.trim() && !/^\d{10}$/.test(values.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit contact number.";
    }
    if (
      values.company_website.trim() &&
      !/^https?:\/\/\S+$/i.test(values.company_website.trim())
    ) {
      nextErrors.company_website =
        "Enter a valid URL starting with http:// or https://.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validate() || !canLoadBackend || !authTokens?.access) {
      return;
    }

    setSubmitting(true);
    setErrors({});

    const res = await updateProfile(
      {
        username: values.username.trim(),
        first_name: values.first_name.trim(),
        last_name: values.last_name.trim(),
        phone: values.phone.trim(),
        company_name: values.company_name.trim(),
        designation: values.designation.trim(),
        company_website: values.company_website.trim(),
        company_address: values.company_address.trim(),
        company_logo: companyLogoFile,
        profile_image: profileImageFile,
      },
      authTokens.access,
      authTokens.refresh,
      updateAuthTokens
    );

    setSubmitting(false);

    if (!res.ok || !res.data) {
      const nextErrors: Record<string, string> = {};
      if (res.error?.fieldErrors) {
        for (const [key, messages] of Object.entries(res.error.fieldErrors)) {
          if (messages[0]) {
            nextErrors[key === "non_field_errors" ? "form" : key] = messages[0];
          }
        }
      }
      if (!nextErrors.form) {
        nextErrors.form =
          res.error?.message ?? "Profile update failed. Please try again.";
      }
      setErrors(nextErrors);
      showToast(nextErrors.form, "warning");
      return;
    }

    applyUpdatedProfile(res.data);
    setDraft(null);
    setCompanyLogoFile(null);
    setProfileImageFile(null);
    const successMsg = res.message ?? "Profile updated successfully";
    setSavedNotice(successMsg);
    showToast(successMsg, "success");
  };

  const logoUrl = liveProfile
    ? resolveBackendMediaUrl(
        liveProfile.company_logo || liveProfile.profile_image
      )
    : null;
  const displayCompanyName =
    values.company_name.trim() || values.username || "Company";

  return (
    <DashboardShell
      role="employer"
      title="Edit Company Profile"
      subtitle="Update your organization name, recruiter details, website, office address, and logo."
      headerActions={
        <ButtonLink href="/employer/profile" variant="outline" size="sm" pill>
          View Company Profile
        </ButtonLink>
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
              void refreshLiveProfile();
            }}
          >
            Retry
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {loadingLive
              ? "Loading employer profile from Django..."
              : `Connected to Django /profile/ (${values.email})`}
          </span>
          <Badge variant="emerald">Live Save Enabled</Badge>
        </div>
      )}

      <form onSubmit={handleSave} noValidate className="space-y-6">
        {savedNotice && (
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800 sm:text-sm">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{savedNotice}</span>
          </div>
        )}

        {errors.form && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 sm:text-sm"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{errors.form}</span>
          </div>
        )}

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
          <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5">
            <CompanyAvatar
              initials={computeInitials(displayCompanyName)}
              imageUrl={logoUrl}
              alt={displayCompanyName}
              color="#2563eb"
              size="lg"
            />
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-900">
                Organization &amp; Recruiter Identity
              </h2>
              <p className="text-xs text-slate-500">
                Updates submit via JSON for text fields or FormData automatically
                when uploading a company logo or photo.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label="Company Name"
              htmlFor="ep-company-name"
              required
              error={errors.company_name}
            >
              <Input
                id="ep-company-name"
                value={values.company_name}
                onChange={(e) => updateField("company_name", e.target.value)}
                hasError={Boolean(errors.company_name)}
              />
            </FormField>

            <FormField
              label="Username"
              htmlFor="ep-username"
              required
              error={errors.username}
            >
              <Input
                id="ep-username"
                value={values.username}
                onChange={(e) => updateField("username", e.target.value)}
                hasError={Boolean(errors.username)}
              />
            </FormField>

            <FormField
              label="First Name"
              htmlFor="ep-first-name"
              error={errors.first_name}
            >
              <Input
                id="ep-first-name"
                value={values.first_name}
                placeholder="e.g. Shruti"
                onChange={(e) => updateField("first_name", e.target.value)}
                hasError={Boolean(errors.first_name)}
              />
            </FormField>

            <FormField
              label="Last Name"
              htmlFor="ep-last-name"
              error={errors.last_name}
            >
              <Input
                id="ep-last-name"
                value={values.last_name}
                placeholder="e.g. Menon"
                onChange={(e) => updateField("last_name", e.target.value)}
                hasError={Boolean(errors.last_name)}
              />
            </FormField>

            <FormField
              label="Designation / Role"
              htmlFor="ep-designation"
              error={errors.designation}
            >
              <Input
                id="ep-designation"
                value={values.designation}
                placeholder="e.g. Talent Acquisition Manager"
                onChange={(e) => updateField("designation", e.target.value)}
                hasError={Boolean(errors.designation)}
              />
            </FormField>

            <FormField
              label="Recruiter Contact Phone"
              htmlFor="ep-phone"
              hint="10-digit mobile number"
              error={errors.phone}
            >
              <Input
                id="ep-phone"
                maxLength={10}
                value={values.phone}
                placeholder="e.g. 9876543210"
                onChange={(e) => updateField("phone", e.target.value)}
                hasError={Boolean(errors.phone)}
              />
            </FormField>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Office Address, Website &amp; Branding
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label="Company Website"
              htmlFor="ep-web"
              error={errors.company_website}
            >
              <Input
                id="ep-web"
                type="url"
                value={values.company_website}
                placeholder="https://yourcompany.in"
                onChange={(e) => updateField("company_website", e.target.value)}
                hasError={Boolean(errors.company_website)}
              />
            </FormField>

            <FormField
              label="Account Email"
              htmlFor="ep-email"
              hint="Account email cannot be edited here"
              error={errors.email}
            >
              <Input id="ep-email" type="email" value={values.email} disabled />
            </FormField>

            <FormField
              label="Company Address"
              htmlFor="ep-address"
              error={errors.company_address}
              className="sm:col-span-2"
            >
              <Textarea
                id="ep-address"
                rows={3}
                value={values.company_address}
                placeholder="Building, street, city, PIN code"
                onChange={(e) => updateField("company_address", e.target.value)}
                hasError={Boolean(errors.company_address)}
              />
            </FormField>

            <FormField
              label="Company Logo (Optional)"
              htmlFor="ep-logo"
              error={errors.company_logo}
            >
              <label
                htmlFor="ep-logo"
                className="flex h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs text-slate-600 transition hover:border-blue-400"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <ImagePlus className="h-4 w-4 shrink-0 text-blue-500" />
                  <span className="truncate">
                    {companyLogoFile
                      ? companyLogoFile.name
                      : liveProfile?.company_logo
                        ? "Replace company logo"
                        : "Upload JPG/PNG logo"}
                  </span>
                </span>
                {companyLogoFile && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setCompanyLogoFile(null);
                    }}
                    className="font-semibold text-rose-600 hover:underline"
                  >
                    Clear
                  </button>
                )}
              </label>
              <input
                id="ep-logo"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) =>
                  setCompanyLogoFile(e.target.files?.[0] ?? null)
                }
              />
            </FormField>

            <FormField
              label="Recruiter Avatar (Optional)"
              htmlFor="ep-avatar"
              error={errors.profile_image}
            >
              <label
                htmlFor="ep-avatar"
                className="flex h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs text-slate-600 transition hover:border-blue-400"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <ImagePlus className="h-4 w-4 shrink-0 text-blue-500" />
                  <span className="truncate">
                    {profileImageFile
                      ? profileImageFile.name
                      : liveProfile?.profile_image
                        ? "Replace recruiter photo"
                        : "Upload JPG/PNG photo"}
                  </span>
                </span>
                {profileImageFile && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setProfileImageFile(null);
                    }}
                    className="font-semibold text-rose-600 hover:underline"
                  >
                    Clear
                  </button>
                )}
              </label>
              <input
                id="ep-avatar"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) =>
                  setProfileImageFile(e.target.files?.[0] ?? null)
                }
              />
            </FormField>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <ButtonLink href="/employer/profile" variant="ghost" pill>
            Cancel
          </ButtonLink>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            pill
            isLoading={submitting || loadingLive}
          >
            <Save className="h-4 w-4" />
            Save Company Profile
          </Button>
        </div>
      </form>
    </DashboardShell>
  );
}
