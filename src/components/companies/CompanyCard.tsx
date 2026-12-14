"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  MapPin,
  Users,
} from "lucide-react";
import { Badge, ButtonLink, CompanyAvatar } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { Company } from "@/types";

interface CompanyCardProps {
  company: Company;
  variant?: "compact" | "grid" | "list";
  className?: string;
}

export function CompanyCard({
  company,
  variant = "grid",
  className,
}: CompanyCardProps) {
  const { followedCompanyIds, toggleFollowCompany } = usePortalState();
  const isFollowing = followedCompanyIds.includes(company.id);

  if (variant === "list") {
    return (
      <article
        className={cn(
          "rounded-2xl border border-slate-200/70 bg-white p-5 sm:p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200",
          className
        )}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <CompanyAvatar
            initials={company.initials}
            color={company.accentColor}
            size="lg"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {company.isVerified && (
                    <Badge variant="blue">
                      <CheckCircle2 className="h-3 w-3" /> Verified
                    </Badge>
                  )}
                  <Badge variant="emerald">{company.workModel}</Badge>
                </div>
                <h4 className="mt-2 font-heading text-lg font-bold text-slate-900">
                  <Link
                    href={`/companies/${company.slug}`}
                    className="hover:text-blue-600"
                  >
                    {company.name}
                  </Link>
                </h4>
                <p className="text-xs font-medium text-slate-500">
                  {company.industry} · {company.teamSizeLabel} · {company.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFollowCompany(company.id, company.name)}
                aria-label={isFollowing ? "Unfollow company" : "Follow company"}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
                  isFollowing
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:text-blue-600"
                )}
              >
                <Bookmark
                  className={cn("h-4 w-4", isFollowing && "fill-current")}
                />
              </button>
            </div>

            <p className="mt-2.5 line-clamp-2 text-sm text-slate-600">
              {company.tagline}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {company.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
            <div className="text-left sm:text-right">
              <p className="text-xs font-semibold text-emerald-600">
                {company.openJobsCount} Open Jobs
              </p>
              <p className="text-[11px] text-slate-400">
                Founded {company.foundedYear}
              </p>
            </div>
            <ButtonLink
              href={`/companies/${company.slug}`}
              variant="outline"
              size="sm"
              pill
            >
              View Profile
            </ButtonLink>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "flex h-full flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-blue-200",
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <CompanyAvatar
            initials={company.initials}
            color={company.accentColor}
            size="md"
          />
          <div className="flex items-center gap-1.5">
            <Badge variant="emerald">
              <Briefcase className="h-3 w-3" />
              {company.openJobsCount} Open {company.openJobsCount === 1 ? "Job" : "Jobs"}
            </Badge>
            {variant !== "compact" && (
              <button
                type="button"
                onClick={() => toggleFollowCompany(company.id, company.name)}
                aria-label={isFollowing ? "Unfollow company" : "Follow company"}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer",
                  isFollowing
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:text-blue-600"
                )}
              >
                <Bookmark
                  className={cn("h-3.5 w-3.5", isFollowing && "fill-current")}
                />
              </button>
            )}
          </div>
        </div>

        <h4 className="mt-4 font-heading text-base font-bold text-slate-900">
          <Link
            href={`/companies/${company.slug}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-600"
          >
            <span>{company.name}</span>
            {company.isVerified && (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500" />
            )}
          </Link>
        </h4>

        {variant !== "compact" && (
          <p className="mt-1 line-clamp-2 text-xs text-slate-500">
            {company.tagline}
          </p>
        )}

        <div className="mt-2.5 space-y-1 text-xs text-slate-500">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-emerald-500" />
            <span>{company.location}</span>
          </p>
          {variant !== "compact" && (
            <p className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-blue-500" />
              <span>{company.size}</span>
            </p>
          )}
        </div>

        {variant !== "compact" && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {company.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <span className="text-xs font-medium text-slate-400">
          {company.industry}
        </span>
        <Link
          href={`/companies/${company.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
        >
          View Company
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
