"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  PlusCircle,
  Save,
  Trash2,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  FormField,
  Input,
  Select,
  Textarea,
  ToggleSwitch,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { LOCATIONS } from "@/data";
import { useLiveBackendJob } from "@/lib/useLiveBackendJob";
import {
  createEmployerJob,
  deleteEmployerJob,
  updateEmployerJob,
} from "@/services";
import type {
  BackendJobDetailDto,
  BackendJobStatus,
  BackendJobType,
  BackendWorkMode,
} from "@/types";

interface EmployerJobFormProps {
  mode: "create" | "edit";
  jobId?: string;
}

interface JobFormValues {
  title: string;
  job_type: BackendJobType;
  work_mode: BackendWorkMode;
  country: string;
  state: string;
  city: string;
  experience_min: string;
  experience_max: string;
  salary_min: string;
  salary_max: string;
  salary_currency: string;
  is_salary_disclosed: boolean;
  vacancies: string;
  application_deadline: string;
  status: BackendJobStatus;
  description: string;
  responsibilities: string;
  requirements: string;
  skillsText: string;
}

const DEFAULT_CREATE_VALUES: JobFormValues = {
  title: "",
  job_type: "full_time",
  work_mode: "hybrid",
  country: "India",
  state: "",
  city: "Bengaluru",
  experience_min: "1",
  experience_max: "4",
  salary_min: "800000",
  salary_max: "1500000",
  salary_currency: "INR",
  is_salary_disclosed: true,
  vacancies: "1",
  application_deadline: "",
  status: "published",
  description: "",
  responsibilities: "",
  requirements: "",
  skillsText: "React, TypeScript, Django REST",
};

function deriveEditValues(liveJob: BackendJobDetailDto | null): JobFormValues {
  if (!liveJob) {
    return {
      ...DEFAULT_CREATE_VALUES,
      city: "",
      salary_min: "",
      salary_max: "",
      skillsText: "",
      status: "draft",
    };
  }

  return {
    title: liveJob.title ?? "",
    job_type: liveJob.job_type ?? "full_time",
    work_mode: liveJob.work_mode ?? "hybrid",
    country: liveJob.country ?? "India",
    state: liveJob.state ?? "",
    city: liveJob.city ?? "",
    experience_min: String(liveJob.experience_min ?? 0),
    experience_max: String(liveJob.experience_max ?? 0),
    salary_min:
      liveJob.salary_min !== null && liveJob.salary_min !== undefined
        ? String(Number(liveJob.salary_min))
        : "",
    salary_max:
      liveJob.salary_max !== null && liveJob.salary_max !== undefined
        ? String(Number(liveJob.salary_max))
        : "",
    salary_currency: liveJob.salary_currency ?? "INR",
    is_salary_disclosed: Boolean(liveJob.is_salary_disclosed),
    vacancies: String(liveJob.vacancies ?? 1),
    application_deadline: liveJob.application_deadline ?? "",
    status: liveJob.status ?? "draft",
    description: liveJob.description ?? "",
    responsibilities: liveJob.responsibilities ?? "",
    requirements: liveJob.requirements ?? "",
    skillsText: Array.isArray(liveJob.skills) ? liveJob.skills.join(", ") : "",
  };
}

export function EmployerJobForm({ mode, jobId }: EmployerJobFormProps) {
  const router = useRouter();
  const { authTokens, updateAuthTokens, showToast } = usePortalState();
  const {
    liveJob,
    liveError,
    loadingLive,
    refreshLiveJob,
    applyUpdatedJob,
  } = useLiveBackendJob(mode === "edit" ? jobId : undefined);

  const [draft, setDraft] = useState<JobFormValues | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [createdJob, setCreatedJob] = useState<BackendJobDetailDto | null>(
    null
  );
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const baseValues =
    mode === "edit" ? deriveEditValues(liveJob) : DEFAULT_CREATE_VALUES;
  const values = draft ?? baseValues;

  const updateField = <K extends keyof JobFormValues>(
    field: K,
    val: JobFormValues[K]
  ) => {
    setDraft((prev) => ({
      ...(prev ?? baseValues),
      [field]: val,
    }));
    setSavedBanner(null);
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

    if (!values.title.trim()) {
      nextErrors.title = "Job title is required.";
    }
    if (!values.city.trim()) {
      nextErrors.city = "City is required.";
    }
    if (!values.description.trim()) {
      nextErrors.description = "Job description is required.";
    }

    const expMin = Number(values.experience_min);
    const expMax = Number(values.experience_max);
    if (
      values.experience_min.trim() === "" ||
      !Number.isInteger(expMin) ||
      expMin < 0
    ) {
      nextErrors.experience_min = "Enter a valid non-negative integer.";
    }
    if (
      values.experience_max.trim() === "" ||
      !Number.isInteger(expMax) ||
      expMax < 0
    ) {
      nextErrors.experience_max = "Enter a valid non-negative integer.";
    } else if (!Number.isNaN(expMin) && expMin > expMax) {
      nextErrors.experience_max =
        "Maximum experience must be greater than or equal to minimum experience.";
    }

    const vac = Number(values.vacancies);
    if (!Number.isInteger(vac) || vac < 1) {
      nextErrors.vacancies = "Vacancies must be at least 1.";
    }

    const hasMinSal = values.salary_min.trim() !== "";
    const hasMaxSal = values.salary_max.trim() !== "";
    const minSal = hasMinSal ? Number(values.salary_min) : null;
    const maxSal = hasMaxSal ? Number(values.salary_max) : null;
    if (minSal !== null && (Number.isNaN(minSal) || minSal < 0)) {
      nextErrors.salary_min = "Minimum salary must be 0 or higher.";
    }
    if (maxSal !== null && (Number.isNaN(maxSal) || maxSal < 0)) {
      nextErrors.salary_max = "Maximum salary must be 0 or higher.";
    } else if (minSal !== null && maxSal !== null && minSal > maxSal) {
      nextErrors.salary_max =
        "Maximum salary must be greater than or equal to minimum salary.";
    }

    if (values.application_deadline.trim()) {
      const todayIso = new Date().toISOString().slice(0, 10);
      if (values.application_deadline < todayIso) {
        nextErrors.application_deadline =
          "Application deadline cannot be in the past.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validate() || !authTokens?.access) return;

    const skillsList = values.skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      responsibilities: values.responsibilities.trim(),
      requirements: values.requirements.trim(),
      job_type: values.job_type,
      work_mode: values.work_mode,
      experience_min: Number(values.experience_min),
      experience_max: Number(values.experience_max),
      salary_min: values.salary_min.trim() ? Number(values.salary_min) : null,
      salary_max: values.salary_max.trim() ? Number(values.salary_max) : null,
      salary_currency: values.salary_currency.trim().toUpperCase() || "INR",
      is_salary_disclosed: values.is_salary_disclosed,
      country: values.country.trim() || "India",
      state: values.state.trim(),
      city: values.city.trim(),
      skills: skillsList,
      vacancies: Number(values.vacancies),
      application_deadline: values.application_deadline.trim() || null,
      status: values.status,
    };

    setSubmitting(true);
    setErrors({});

    const res =
      mode === "edit" && jobId
        ? await updateEmployerJob(
            jobId,
            payload,
            authTokens.access,
            authTokens.refresh,
            updateAuthTokens
          )
        : await createEmployerJob(
            payload,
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
          res.error?.message ?? "Unable to save job listing. Please try again.";
      }
      setErrors(nextErrors);
      showToast(nextErrors.form, "warning");
      return;
    }

    if (mode === "edit") {
      applyUpdatedJob(res.data);
      setDraft(null);
      const msg = `Updated "${res.data.title}" (${res.data.status ?? values.status}).`;
      setSavedBanner(msg);
      showToast(msg, "success");
    } else {
      setCreatedJob(res.data);
      setDraft(null);
      const msg =
        res.message ?? `Job "${res.data.title}" posted successfully.`;
      setSavedBanner(msg);
      showToast(msg, "success");
    }
  };

  const handleDelete = async () => {
    if (!jobId || deleting || !authTokens?.access) return;
    setDeleting(true);
    const res = await deleteEmployerJob(
      jobId,
      authTokens.access,
      authTokens.refresh,
      updateAuthTokens
    );
    setDeleting(false);

    if (!res.ok) {
      showToast(res.error?.message ?? "Failed to delete job listing.", "warning");
      setConfirmDelete(false);
      return;
    }

    showToast("Job listing deleted.", "info");
    router.push("/employer/jobs");
  };

  return (
    <DashboardShell
      role="employer"
      title={mode === "edit" ? "Edit Job Opening" : "Post a New Job"}
      subtitle={
        mode === "edit"
          ? `Updating listing${liveJob?.title ? ` — ${liveJob.title}` : ""} via Django /jobs/<id>/ API.`
          : "Publish a new job requisition directly to your Django backend (/jobs/create/)."
      }
      headerActions={
        <>
          {mode === "edit" && jobId && (
            <ButtonLink
              href={`/employer/jobs/${jobId}`}
              variant="outline"
              size="sm"
              pill
            >
              <Eye className="h-3.5 w-3.5" />
              View Details
            </ButtonLink>
          )}
          <ButtonLink href="/employer/jobs" variant="outline" size="sm" pill>
            Manage Jobs
          </ButtonLink>
        </>
      }
    >
      {mode === "edit" && liveError ? (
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
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {mode === "edit"
              ? loadingLive
                ? "Loading job details from Django..."
                : `Editing Backend Job ID: ${jobId}`
              : "Connected to Django POST /jobs/create/"}
          </span>
          <Badge variant="emerald">Employer API Ready</Badge>
        </div>
      )}

      {createdJob ? (
        <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-card sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-heading text-2xl font-bold text-slate-900">
            {createdJob.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {savedBanner ?? "Your job has been saved in Django."}
          </p>
          <div className="mt-4 space-y-1.5 rounded-2xl border border-emerald-200/80 bg-emerald-50/55 p-4 text-xs sm:text-sm">
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Job ID:</span>{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs">
                {createdJob.id}
              </code>
            </p>
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Location:</span>{" "}
              {createdJob.city}
              {createdJob.state ? `, ${createdJob.state}` : ""},{" "}
              {createdJob.country}
            </p>
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Status:</span>{" "}
              {createdJob.status ?? "draft"}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink
              href={`/employer/jobs/${createdJob.id}`}
              variant="primary"
              pill
            >
              <Eye className="h-4 w-4" />
              View Job Details (GET by ID)
            </ButtonLink>
            <ButtonLink
              href={`/employer/jobs/${createdJob.id}/edit`}
              variant="outline"
              pill
            >
              Edit Listing
            </ButtonLink>
            <Button
              type="button"
              variant="ghost"
              pill
              onClick={() => {
                setCreatedJob(null);
                setSavedBanner(null);
              }}
            >
              Post Another Job
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {savedBanner && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-xs font-semibold text-emerald-900 sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{savedBanner}</span>
              </div>
              <ButtonLink
                href={jobId ? `/employer/jobs/${jobId}` : "/employer/jobs"}
                variant="outline"
                size="sm"
                pill
              >
                View Listing
              </ButtonLink>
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
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Role, Location &amp; Compensation
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <FormField
                label="Job Title"
                htmlFor="job-title"
                error={errors.title}
                required
                className="sm:col-span-2"
              >
                <Input
                  id="job-title"
                  value={values.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="e.g. Senior React & Django Full Stack Engineer"
                  hasError={Boolean(errors.title)}
                />
              </FormField>

              <FormField
                label="Listing Status"
                htmlFor="job-status"
                error={errors.status}
              >
                <Select
                  id="job-status"
                  value={values.status}
                  onChange={(e) =>
                    updateField("status", e.target.value as BackendJobStatus)
                  }
                  hasError={Boolean(errors.status)}
                >
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft</option>
                  {mode === "edit" && <option value="closed">Closed</option>}
                </Select>
              </FormField>

              <FormField
                label="Employment Type"
                htmlFor="job-type"
                error={errors.job_type}
                required
              >
                <Select
                  id="job-type"
                  value={values.job_type}
                  onChange={(e) =>
                    updateField("job_type", e.target.value as BackendJobType)
                  }
                  hasError={Boolean(errors.job_type)}
                >
                  <option value="full_time">Full Time</option>
                  <option value="part_time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                  <option value="freelance">Freelance</option>
                </Select>
              </FormField>

              <FormField
                label="Work Mode"
                htmlFor="job-mode"
                error={errors.work_mode}
                required
              >
                <Select
                  id="job-mode"
                  value={values.work_mode}
                  onChange={(e) =>
                    updateField("work_mode", e.target.value as BackendWorkMode)
                  }
                  hasError={Boolean(errors.work_mode)}
                >
                  <option value="hybrid">Hybrid</option>
                  <option value="remote">Remote</option>
                  <option value="onsite">On-site</option>
                </Select>
              </FormField>

              <FormField
                label="Vacancies"
                htmlFor="job-vacancies"
                error={errors.vacancies}
                required
              >
                <Input
                  id="job-vacancies"
                  type="number"
                  min={1}
                  value={values.vacancies}
                  onChange={(e) => updateField("vacancies", e.target.value)}
                  hasError={Boolean(errors.vacancies)}
                />
              </FormField>

              <FormField
                label="City"
                htmlFor="job-city"
                error={errors.city}
                required
              >
                <Input
                  id="job-city"
                  list="jobmitra-city-suggestions"
                  value={values.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="e.g. Bengaluru"
                  hasError={Boolean(errors.city)}
                />
                <datalist id="jobmitra-city-suggestions">
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.city} />
                  ))}
                </datalist>
              </FormField>

              <FormField
                label="State (Optional)"
                htmlFor="job-state"
                error={errors.state}
              >
                <Input
                  id="job-state"
                  value={values.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="e.g. Karnataka"
                  hasError={Boolean(errors.state)}
                />
              </FormField>

              <FormField
                label="Country"
                htmlFor="job-country"
                error={errors.country}
              >
                <Input
                  id="job-country"
                  value={values.country}
                  onChange={(e) => updateField("country", e.target.value)}
                  placeholder="India"
                  hasError={Boolean(errors.country)}
                />
              </FormField>

              <FormField
                label="Min Experience (Years)"
                htmlFor="job-exp-min"
                error={errors.experience_min}
              >
                <Input
                  id="job-exp-min"
                  type="number"
                  min={0}
                  value={values.experience_min}
                  onChange={(e) =>
                    updateField("experience_min", e.target.value)
                  }
                  hasError={Boolean(errors.experience_min)}
                />
              </FormField>

              <FormField
                label="Max Experience (Years)"
                htmlFor="job-exp-max"
                error={errors.experience_max}
              >
                <Input
                  id="job-exp-max"
                  type="number"
                  min={0}
                  value={values.experience_max}
                  onChange={(e) =>
                    updateField("experience_max", e.target.value)
                  }
                  hasError={Boolean(errors.experience_max)}
                />
              </FormField>

              <FormField
                label="Application Deadline (Optional)"
                htmlFor="job-deadline"
                error={errors.application_deadline}
              >
                <Input
                  id="job-deadline"
                  type="date"
                  value={values.application_deadline}
                  onChange={(e) =>
                    updateField("application_deadline", e.target.value)
                  }
                  hasError={Boolean(errors.application_deadline)}
                />
              </FormField>

              <FormField
                label="Min Annual Salary (INR)"
                htmlFor="job-sal-min"
                error={errors.salary_min}
              >
                <Input
                  id="job-sal-min"
                  type="number"
                  min={0}
                  value={values.salary_min}
                  onChange={(e) => updateField("salary_min", e.target.value)}
                  placeholder="e.g. 800000"
                  hasError={Boolean(errors.salary_min)}
                />
              </FormField>

              <FormField
                label="Max Annual Salary (INR)"
                htmlFor="job-sal-max"
                error={errors.salary_max}
              >
                <Input
                  id="job-sal-max"
                  type="number"
                  min={0}
                  value={values.salary_max}
                  onChange={(e) => updateField("salary_max", e.target.value)}
                  placeholder="e.g. 1500000"
                  hasError={Boolean(errors.salary_max)}
                />
              </FormField>

              <FormField
                label="Currency"
                htmlFor="job-currency"
                error={errors.salary_currency}
              >
                <Input
                  id="job-currency"
                  maxLength={3}
                  value={values.salary_currency}
                  onChange={(e) =>
                    updateField("salary_currency", e.target.value.toUpperCase())
                  }
                  hasError={Boolean(errors.salary_currency)}
                />
              </FormField>

              <div className="sm:col-span-2 lg:col-span-3">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <ToggleSwitch
                    checked={values.is_salary_disclosed}
                    onChange={(val) => updateField("is_salary_disclosed", val)}
                    label="Disclose Salary Range to Candidates"
                    description="Show compensation publicly on job cards and recommendations"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Description, Requirements &amp; Skills
            </h2>
            <div className="mt-5 space-y-4">
              <FormField
                label="Job Description"
                htmlFor="job-desc"
                error={errors.description}
                required
              >
                <Textarea
                  id="job-desc"
                  rows={4}
                  value={values.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Describe the role, team mission, and core deliverables..."
                  hasError={Boolean(errors.description)}
                />
              </FormField>

              <FormField
                label="Responsibilities (Optional)"
                htmlFor="job-resp"
                error={errors.responsibilities}
              >
                <Textarea
                  id="job-resp"
                  rows={3}
                  value={values.responsibilities}
                  onChange={(e) =>
                    updateField("responsibilities", e.target.value)
                  }
                  placeholder="Lead system design, collaborate with product & engineering..."
                  hasError={Boolean(errors.responsibilities)}
                />
              </FormField>

              <FormField
                label="Requirements (Optional)"
                htmlFor="job-req"
                error={errors.requirements}
              >
                <Textarea
                  id="job-req"
                  rows={3}
                  value={values.requirements}
                  onChange={(e) => updateField("requirements", e.target.value)}
                  placeholder="3+ years with React, Next.js, or Python/Django..."
                  hasError={Boolean(errors.requirements)}
                />
              </FormField>

              <FormField
                label="Core Skills (comma separated)"
                htmlFor="job-skills"
                error={errors.skills}
              >
                <Input
                  id="job-skills"
                  value={values.skillsText}
                  onChange={(e) => updateField("skillsText", e.target.value)}
                  placeholder="React, TypeScript, Django REST, PostgreSQL"
                  hasError={Boolean(errors.skills)}
                />
              </FormField>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              {mode === "edit" && jobId && !confirmDelete && (
                <Button
                  type="button"
                  variant="outline"
                  pill
                  onClick={() => setConfirmDelete(true)}
                  className="border-rose-200 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Job
                </Button>
              )}
              {mode === "edit" && jobId && confirmDelete && (
                <div className="flex flex-wrap items-center gap-2">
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
                    Keep Job
                  </Button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/employer/jobs" variant="ghost" pill>
                Cancel
              </ButtonLink>
              <Button
                type="submit"
                variant="emerald"
                size="lg"
                pill
                isLoading={submitting || loadingLive}
              >
                {mode === "edit" ? (
                  <>
                    <Save className="h-4 w-4" />
                    Save Job Changes
                  </>
                ) : (
                  <>
                    <PlusCircle className="h-4 w-4" />
                    Post Job
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      )}
    </DashboardShell>
  );
}
