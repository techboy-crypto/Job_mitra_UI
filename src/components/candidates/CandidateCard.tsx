"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
} from "lucide-react";
import { Badge, ButtonLink, CompanyAvatar } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { CandidateListingItem } from "@/types";

interface CandidateCardProps {
  candidate: CandidateListingItem;
  variant?: "grid" | "list";
  className?: string;
}

export function CandidateCard({
  candidate,
  variant = "list",
  className,
}: CandidateCardProps) {
  const { savedCandidateIds, toggleSaveCandidate } = usePortalState();
  const isSaved = savedCandidateIds.includes(candidate.id);

  const badgeVariant =
    candidate.availabilityBadge === "Immediate joiner"
      ? "emerald"
      : candidate.availabilityBadge === "Open to work"
        ? "blue"
        : "amber";

  return (
    <article
      className={cn(
        "rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200",
        variant === "grid" && "flex h-full flex-col justify-between",
        className
      )}
    >
      <div className={cn(variant === "list" && "flex flex-col gap-5 sm:flex-row sm:items-start")}>
        <div className="flex items-start justify-between gap-3">
          <CompanyAvatar
            initials={candidate.initials}
            color={candidate.accentColor}
            size="lg"
          />
          {variant === "grid" && (
            <button
              type="button"
              onClick={() => toggleSaveCandidate(candidate.id, candidate.name)}
              aria-label={isSaved ? "Remove saved candidate" : "Shortlist candidate"}
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
                isSaved
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:text-blue-600"
              )}
            >
              <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
            </button>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={badgeVariant}>{candidate.availabilityBadge}</Badge>
                <Badge variant="slate">{candidate.workModel}</Badge>
                {candidate.openToRelocate && (
                  <Badge variant="indigo">Open to Relocate</Badge>
                )}
              </div>

              <h3 className="mt-2.5 font-heading text-lg font-bold text-slate-900">
                <Link
                  href={`/candidates/${candidate.slug}`}
                  className="inline-flex items-center gap-1.5 hover:text-blue-600"
                >
                  <span>{candidate.name}</span>
                  {candidate.isVerified && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500" />
                  )}
                </Link>
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-700">
                {candidate.headline}
              </p>
            </div>

            {variant === "list" && (
              <button
                type="button"
                onClick={() => toggleSaveCandidate(candidate.id, candidate.name)}
                aria-label={isSaved ? "Remove saved candidate" : "Shortlist candidate"}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
                  isSaved
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:text-blue-600"
                )}
              >
                <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-500" />
              {candidate.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-blue-500" />
              {candidate.experienceYears} yrs exp · {candidate.availability}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
              <IndianRupee className="h-3.5 w-3.5 text-blue-600" />
              Expected {candidate.expectedSalary.replace("₹", "")}
            </span>
          </div>

          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {candidate.summary}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {candidate.skills.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
        <span className="text-xs text-slate-500">
          {candidate.currentCompany} · {candidate.education}
        </span>
        <ButtonLink
          href={`/candidates/${candidate.slug}`}
          variant="outline"
          size="sm"
          pill
        >
          View Talent Profile
          <ArrowRight className="h-3.5 w-3.5" />
        </ButtonLink>
      </div>
    </article>
  );
}
