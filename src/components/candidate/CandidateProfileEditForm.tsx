"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Save,
  UploadCloud,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  CompanyAvatar,
  FormField,
  Input,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { useLiveBackendProfile } from "@/lib/useLiveBackendProfile";
import { computeInitials } from "@/lib/utils";
import { resolveBackendMediaUrl, updateProfile } from "@/services";
import type { AuthUser, BackendProfileData } from "@/types";

interface CandidateDraftState {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  current_role: string;
  desired_role: string;
  current_city: string;
  preferred_city: string;
  current_salary: string;
  expected_salary: string;
  experience: string;
}

function deriveBaseValues(
  liveProfile: BackendProfileData | null,
  sessionUser: AuthUser | null
): CandidateDraftState {
  if (liveProfile) {
    return {
      username: liveProfile.username ?? "",
      first_name: liveProfile.first_name ?? "",
      last_name: liveProfile.last_name ?? "",
      email: liveProfile.email ?? "",
      phone: liveProfile.phone ?? "",
      current_role: liveProfile.current_role ?? "",
      desired_role: liveProfile.desired_role ?? "",
      current_city: liveProfile.current_city ?? "",
      preferred_city: liveProfile.preferred_city ?? "",
      current_salary:
        liveProfile.current_salary !== null &&
        liveProfile.current_salary !== undefined
          ? String(liveProfile.current_salary)
          : "",
      expected_salary:
        liveProfile.expected_salary !== null &&
        liveProfile.expected_salary !== undefined
          ? String(liveProfile.expected_salary)
          : "",
      experience:
        liveProfile.experience !== null && liveProfile.experience !== undefined
          ? String(liveProfile.experience)
          : "",
    };
  }

  return {
    username: sessionUser?.username || sessionUser?.name || "",
    first_name: "",
    last_name: "",
    email: sessionUser?.email || "",
    phone: "",
    current_role: "",
    desired_role: "",
    current_city: "",
    preferred_city: "",
    current_salary: "",
    expected_salary: "",
    experience: "",
  };
}

export function CandidateProfileEditForm() {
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
  } = useLiveBackendProfile("candidate");

  const [draft, setDraft] = useState<CandidateDraftState | null>(null);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const values = draft ?? deriveBaseValues(liveProfile, demoUser);

  const updateField = (field: keyof CandidateDraftState, value: string) => {
    setDraft((prev) => ({
      ...(prev ?? deriveBaseValues(liveProfile, demoUser)),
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
    if (values.phone.trim() && !/^\d{10}$/.test(values.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (values.current_salary.trim()) {
      const parsed = Number(values.current_salary);
      if (!Number.isInteger(parsed) || parsed < 0) {
        nextErrors.current_salary = "Current salary must be a whole number.";
      }
    }
    if (values.expected_salary.trim()) {
      const parsed = Number(values.expected_salary);
      if (!Number.isInteger(parsed) || parsed < 0) {
        nextErrors.expected_salary = "Expected salary must be a whole number.";
      }
    }
    if (values.experience.trim()) {
      const exp = Number(values.experience);
      if (Number.isNaN(exp) || exp < 0 || exp > 99.9) {
        nextErrors.experience = "Experience must be between 0 and 99.9 years.";
      }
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
        current_role: values.current_role.trim(),
        desired_role: values.desired_role.trim(),
        current_city: values.current_city.trim(),
        preferred_city: values.preferred_city.trim(),
        current_salary: values.current_salary.trim()
          ? Number(values.current_salary.trim())
          : null,
        expected_salary: values.expected_salary.trim()
          ? Number(values.expected_salary.trim())
          : null,
        experience: values.experience.trim() ? values.experience.trim() : null,
        profile_image: profileImageFile,
        resume: resumeFile,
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
    setProfileImageFile(null);
    setResumeFile(null);
    const successMsg = res.message ?? "Profile updated successfully";
    setSavedNotice(successMsg);
    showToast(successMsg, "success");
  };

  const displayName =
    [values.first_name, values.last_name].filter(Boolean).join(" ").trim() ||
    values.username ||
    "Job Seeker";
  const avatarUrl = liveProfile
    ? resolveBackendMediaUrl(liveProfile.profile_image)
    : null;
  const resumeUrl = liveProfile
    ? resolveBackendMediaUrl(liveProfile.resume)
    : null;

  return (
    <DashboardShell
      role="candidate"
      title="Edit Profile"
      subtitle="Update your name, role target, preferred cities, INR package, photo, and resume."
      headerActions={
        <ButtonLink href="/candidate/profile" variant="outline" size="sm" pill>
          Preview My Profile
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
              ? "Loading latest profile from Django..."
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-4">
              <CompanyAvatar
                initials={computeInitials(displayName)}
                imageUrl={avatarUrl}
                alt={displayName}
                color="#2563eb"
                size="lg"
              />
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  Basic Information &amp; Photo
                </h2>
                <p className="text-xs text-slate-500">
                  Leave photo blank to update text fields with JSON, or select an
                  image/resume to upload via multipart FormData.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label="Username"
              htmlFor="cp-username"
              required
              error={errors.username}
            >
              <Input
                id="cp-username"
                value={values.username}
                onChange={(e) => updateField("username", e.target.value)}
                hasError={Boolean(errors.username)}
              />
            </FormField>

            <FormField
              label="Email Address"
              htmlFor="cp-email"
              hint="Account email cannot be edited here"
              error={errors.email}
            >
              <Input
                id="cp-email"
                type="email"
                value={values.email}
                disabled
              />
            </FormField>

            <FormField
              label="First Name"
              htmlFor="cp-first-name"
              error={errors.first_name}
            >
              <Input
                id="cp-first-name"
                value={values.first_name}
                placeholder="e.g. Subarna"
                onChange={(e) => updateField("first_name", e.target.value)}
                hasError={Boolean(errors.first_name)}
              />
            </FormField>

            <FormField
              label="Last Name"
              htmlFor="cp-last-name"
              error={errors.last_name}
            >
              <Input
                id="cp-last-name"
                value={values.last_name}
                placeholder="e.g. Naskar"
                onChange={(e) => updateField("last_name", e.target.value)}
                hasError={Boolean(errors.last_name)}
              />
            </FormField>

            <FormField
              label="Phone Number"
              htmlFor="cp-phone"
              hint="10-digit mobile number"
              error={errors.phone}
            >
              <Input
                id="cp-phone"
                maxLength={10}
                value={values.phone}
                placeholder="e.g. 8952416322"
                onChange={(e) => updateField("phone", e.target.value)}
                hasError={Boolean(errors.phone)}
              />
            </FormField>

            <FormField
              label="Profile Photo (Optional)"
              htmlFor="cp-profile-image"
              error={errors.profile_image}
            >
              <label
                htmlFor="cp-profile-image"
                className="flex h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs text-slate-600 transition hover:border-blue-400"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <ImagePlus className="h-4 w-4 shrink-0 text-blue-500" />
                  <span className="truncate">
                    {profileImageFile
                      ? profileImageFile.name
                      : liveProfile?.profile_image
                        ? "Replace profile photo"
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
                id="cp-profile-image"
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

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Role Preferences, Cities &amp; Compensation
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FormField
              label="Current Role"
              htmlFor="cp-current-role"
              error={errors.current_role}
            >
              <Input
                id="cp-current-role"
                value={values.current_role}
                placeholder="e.g. Frontend Developer"
                onChange={(e) => updateField("current_role", e.target.value)}
                hasError={Boolean(errors.current_role)}
              />
            </FormField>

            <FormField
              label="Desired Role"
              htmlFor="cp-desired-role"
              error={errors.desired_role}
            >
              <Input
                id="cp-desired-role"
                value={values.desired_role}
                placeholder="e.g. Full Stack Developer"
                onChange={(e) => updateField("desired_role", e.target.value)}
                hasError={Boolean(errors.desired_role)}
              />
            </FormField>

            <FormField
              label="Total Experience (Years)"
              htmlFor="cp-exp"
              error={errors.experience}
            >
              <Input
                id="cp-exp"
                type="number"
                step="0.1"
                min="0"
                max="99.9"
                value={values.experience}
                placeholder="e.g. 2.5"
                onChange={(e) => updateField("experience", e.target.value)}
                hasError={Boolean(errors.experience)}
              />
            </FormField>

            <FormField
              label="Current City"
              htmlFor="cp-current-city"
              error={errors.current_city}
            >
              <Input
                id="cp-current-city"
                value={values.current_city}
                placeholder="e.g. Ahmedabad"
                onChange={(e) => updateField("current_city", e.target.value)}
                hasError={Boolean(errors.current_city)}
              />
            </FormField>

            <FormField
              label="Preferred City"
              htmlFor="cp-pref-city"
              error={errors.preferred_city}
            >
              <Input
                id="cp-pref-city"
                value={values.preferred_city}
                placeholder="e.g. Bengaluru"
                onChange={(e) => updateField("preferred_city", e.target.value)}
                hasError={Boolean(errors.preferred_city)}
              />
            </FormField>

            <FormField
              label="Current Annual Salary (INR)"
              htmlFor="cp-current-salary"
              error={errors.current_salary}
            >
              <Input
                id="cp-current-salary"
                type="number"
                min="0"
                value={values.current_salary}
                placeholder="e.g. 600000"
                onChange={(e) => updateField("current_salary", e.target.value)}
                hasError={Boolean(errors.current_salary)}
              />
            </FormField>

            <FormField
              label="Expected Annual Salary (INR)"
              htmlFor="cp-expected-salary"
              error={errors.expected_salary}
            >
              <Input
                id="cp-expected-salary"
                type="number"
                min="0"
                value={values.expected_salary}
                placeholder="e.g. 900000"
                onChange={(e) => updateField("expected_salary", e.target.value)}
                hasError={Boolean(errors.expected_salary)}
              />
            </FormField>

            <FormField
              label="Resume File (PDF / DOC)"
              htmlFor="cp-resume"
              error={errors.resume}
              className="sm:col-span-2"
            >
              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="cp-resume"
                  className="flex h-11 flex-1 cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs text-slate-600 transition hover:border-blue-400"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <UploadCloud className="h-4 w-4 shrink-0 text-blue-500" />
                    <span className="truncate">
                      {resumeFile
                        ? resumeFile.name
                        : liveProfile?.resume
                          ? `Current: ${liveProfile.resume.split("/").pop()}`
                          : "Choose PDF / DOCX resume"}
                    </span>
                  </span>
                  {resumeFile && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setResumeFile(null);
                      }}
                      className="font-semibold text-rose-600 hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </label>
                {resumeUrl && !resumeFile && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                  >
                    View Saved
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <input
                id="cp-resume"
                type="file"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
              />
            </FormField>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <ButtonLink href="/candidate/profile" variant="ghost" pill>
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
            Save Profile Changes
          </Button>
        </div>
      </form>
    </DashboardShell>
  );
}
