"use client";

import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  Building2,
  Clock,
  IndianRupee,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  Badge,
  ButtonLink,
  CompanyAvatar,
  getJobTypeBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { Job } from "@/types";

interface JobCardProps {
  job: Job;
  variant?: "featured" | "grid" | "list";
  className?: string;
}

export function JobCard({
  job,
  variant = "grid",
  className,
}: JobCardProps) {
  const { savedJobIds, appliedJobIds, toggleSaveJob } = usePortalState();
  const isSaved = savedJobIds.includes(job.id);
  const isApplied = appliedJobIds.includes(job.id);

  if (variant === "list") {
    return (
      <article
        className={cn(
          "rounded-2xl border bg-white p-5 sm:p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200",
          job.isFeatured ? "border-blue-200/80" : "border-slate-200/70",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getJobTypeBadgeVariant(job.jobType)}>
              <Briefcase className="h-3 w-3" />
              {job.jobType}
            </Badge>
            <Badge variant="slate">{job.workMode}</Badge>
            {job.isFresherFriendly && (
              <Badge variant="emerald">
                <Sparkles className="h-3 w-3" />
                Fresher Friendly
              </Badge>
            )}
            {job.isFeatured && <Badge variant="blue">Featured</Badge>}
          </div>

          <button
            type="button"
            onClick={() => toggleSaveJob(job.id, job.title)}
            aria-label={isSaved ? "Remove saved job" : "Save job"}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer",
              isSaved
                ? "border-blue-200 bg-blue-50 text-blue-600"
                : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:text-blue-600"
            )}
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          </button>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <CompanyAvatar
            initials={job.companyInitials}
            color={job.companyAccent}
            size="lg"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-heading text-lg font-bold text-slate-900">
              <Link
                href={`/jobs/${job.slug}`}
                className="transition-colors hover:text-blue-600"
              >
                {job.title}
              </Link>
            </h4>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500 sm:text-sm">
              <Link
                href={`/companies/${job.companySlug}`}
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-600"
              >
                <Building2 className="h-3.5 w-3.5 text-blue-500" />
                {job.companyName}
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                <IndianRupee className="h-3.5 w-3.5 text-blue-600" />
                {job.salaryDisplay.replace("₹", "")}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {job.experienceLabel}
              </span>
            </div>
            <p className="mt-2.5 line-clamp-2 text-sm text-slate-600">
              {job.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
            <ButtonLink
              href={`/jobs/${job.slug}`}
              variant={isApplied ? "secondary" : "outline"}
              size="sm"
              pill
            >
              {isApplied ? "Applied" : "View Details"}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-400">
          <span>Posted {job.postedLabel}</span>
          <span>ID: {job.jobCode}</span>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "flex h-full flex-col justify-between rounded-2xl border bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-blue-200",
        job.isFeatured && variant === "grid"
          ? "border-blue-200/80"
          : "border-slate-200/70",
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={getJobTypeBadgeVariant(job.jobType)}>
              {job.jobType}
            </Badge>
            {job.isFresherFriendly && (
              <Badge variant="emerald">Fresher</Badge>
            )}
          </div>
          <button
            type="button"
            onClick={() => toggleSaveJob(job.id, job.title)}
            aria-label={isSaved ? "Remove saved job" : "Save job"}
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
              isSaved
                ? "border-blue-200 bg-blue-50 text-blue-600"
                : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:text-blue-600"
            )}
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          </button>
        </div>

        <h4 className="mt-3 font-heading text-base font-bold leading-snug text-slate-900">
          <Link
            href={`/jobs/${job.slug}`}
            className="transition-colors hover:text-blue-600"
          >
            {job.title}
          </Link>
        </h4>

        <div className="mt-2.5 space-y-1.5 text-xs text-slate-500">
          <p className="flex items-center gap-1.5 font-semibold text-slate-800">
            <IndianRupee className="h-3.5 w-3.5 text-blue-600" />
            <span>{job.salaryDisplay.replace("₹", "")}</span>
            <span className="text-slate-300">•</span>
            <span className="font-medium text-slate-500">{job.experienceLabel}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-emerald-500" />
            <span>
              {job.location} ({job.workMode})
            </span>
          </p>
        </div>

        {variant !== "featured" && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link
          href={`/companies/${job.companySlug}`}
          className="flex min-w-0 items-center gap-2.5 group"
        >
          <CompanyAvatar
            initials={job.companyInitials}
            color={job.companyAccent}
            size="sm"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-800 group-hover:text-blue-600">
              {job.companyName}
            </p>
            <p className="text-[11px] text-slate-400">{job.postedLabel}</p>
          </div>
        </Link>

        <ButtonLink
          href={`/jobs/${job.slug}`}
          variant={isApplied ? "secondary" : "outline"}
          size="sm"
          pill
        >
          {isApplied ? "Applied" : "Apply"}
        </ButtonLink>
      </div>
    </article>
  );
}
