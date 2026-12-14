import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "blue"
  | "emerald"
  | "amber"
  | "rose"
  | "indigo"
  | "slate";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-200/70",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  amber: "bg-amber-50 text-amber-700 border-amber-200/70",
  rose: "bg-rose-50 text-rose-700 border-rose-200/70",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

export function Badge({
  variant = "blue",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold",
        BADGE_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function getJobTypeBadgeVariant(jobType: string): BadgeVariant {
  switch (jobType) {
    case "Full Time":
      return "emerald";
    case "Contract":
      return "amber";
    case "Internship":
      return "indigo";
    case "Part Time":
      return "blue";
    case "Freelance":
      return "rose";
    default:
      return "slate";
  }
}

export function getStatusBadgeVariant(status: string): BadgeVariant {
  switch (status) {
    case "Active":
    case "Offer Received":
    case "Hired":
    case "Paid":
    case "Upcoming":
    case "Scheduled":
    case "Shortlisted":
      return "emerald";
    case "Interview":
    case "Interview Scheduled":
    case "Pending Confirmation":
      return "blue";
    case "Under Review":
    case "Paused":
    case "Promo":
      return "amber";
    case "Rejected":
    case "Closed":
    case "Cancelled":
      return "rose";
    default:
      return "slate";
  }
}
