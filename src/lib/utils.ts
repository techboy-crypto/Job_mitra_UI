import type {
  BackendJobStatus,
  BackendJobType,
  BackendWorkMode,
  PaginatedResponse,
  UserRole,
} from "@/types";

const JOB_TYPE_LABELS: Record<BackendJobType, string> = {
  full_time: "Full Time",
  part_time: "Part Time",
  contract: "Contract",
  internship: "Internship",
  freelance: "Freelance",
};

const WORK_MODE_LABELS: Record<BackendWorkMode, string> = {
  onsite: "On-site",
  remote: "Remote",
  hybrid: "Hybrid",
};

const JOB_STATUS_LABELS: Record<BackendJobStatus, string> = {
  draft: "Draft",
  published: "Published",
  closed: "Closed",
};

export function formatBackendJobType(value?: string | null): string {
  if (!value) return "Full Time";
  return JOB_TYPE_LABELS[value as BackendJobType] ?? value.replace(/_/g, " ");
}

export function formatBackendWorkMode(value?: string | null): string {
  if (!value) return "Hybrid";
  return WORK_MODE_LABELS[value as BackendWorkMode] ?? value;
}

export function formatBackendJobStatus(value?: string | null): string {
  if (!value) return "Draft";
  return JOB_STATUS_LABELS[value as BackendJobStatus] ?? value;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function normalizeBackendRole(userType?: string | null): UserRole {
  return userType?.trim().toLowerCase() === "employee"
    ? "employer"
    : "candidate";
}

export function computeInitials(label: string): string {
  const parts = label.trim().split(/[\s._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }
  return label.trim().slice(0, 2).toUpperCase() || "JM";
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSalaryRange(
  minVal: string | number | null | undefined,
  maxVal: string | number | null | undefined,
  currency = "INR"
): string {
  const min = minVal !== null && minVal !== undefined ? Number(minVal) : null;
  const max = maxVal !== null && maxVal !== undefined ? Number(maxVal) : null;
  if (min === null && max === null) return "Compensation disclosed on shortlist";

  const formatAmount = (val: number) => {
    if (currency.toUpperCase() === "INR") {
      if (val >= 100000) {
        const lpa = val / 100000;
        return `₹${Number.isInteger(lpa) ? lpa : lpa.toFixed(1)} LPA`;
      }
      return formatInr(val);
    }
    return `${currency.toUpperCase()} ${val.toLocaleString("en-IN")}`;
  };

  if (min !== null && max !== null) {
    if (currency.toUpperCase() === "INR" && min >= 100000 && max >= 100000) {
      const minL = min / 100000;
      const maxL = max / 100000;
      return `₹${Number.isInteger(minL) ? minL : minL.toFixed(1)} - ₹${Number.isInteger(maxL) ? maxL : maxL.toFixed(1)} LPA`;
    }
    return `${formatAmount(min)} - ${formatAmount(max)}`;
  }

  return formatAmount((min ?? max) as number);
}

export function paginateList<T>(
  items: T[],
  page = 1,
  pageSize = 9
): PaginatedResponse<T> {
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize;
  const results = items.slice(start, start + safePageSize);

  return {
    count: items.length,
    next: safePage < totalPages ? `?page=${safePage + 1}` : null,
    previous: safePage > 1 ? `?page=${safePage - 1}` : null,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
    results,
  };
}
