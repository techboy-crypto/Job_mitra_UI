import { COMPANIES, JOBS } from "@/data";
import { paginateList } from "@/lib/utils";
import type { Company, CompanyFilterParams, Job, PaginatedResponse } from "@/types";
import { API_CONFIG, apiRequest } from "./apiClient";

/** Future DRF endpoint: GET /api/v1/companies/ */
export async function getCompanies(
  filters: CompanyFilterParams = {}
): Promise<PaginatedResponse<Company>> {
  if (!API_CONFIG.useMockData) {
    const res = await apiRequest<PaginatedResponse<Company>>("/companies/");
    if (res.ok && res.data) return res.data;
  }

  let list = [...COMPANIES];

  if (filters.q) {
    const q = filters.q.toLowerCase().trim();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (filters.location && filters.location !== "All Locations") {
    const loc = filters.location.toLowerCase();
    list = list.filter(
      (c) =>
        c.city.toLowerCase().includes(loc) ||
        c.location.toLowerCase().includes(loc) ||
        c.offices.some((o) => o.toLowerCase().includes(loc))
    );
  }

  if (filters.industry && filters.industry !== "All Industries") {
    list = list.filter((c) =>
      c.industry.toLowerCase().includes(filters.industry!.toLowerCase())
    );
  }

  if (filters.sizes?.length) {
    list = list.filter((c) => filters.sizes!.includes(c.size));
  }

  if (filters.workModels?.length) {
    list = list.filter((c) => filters.workModels!.includes(c.workModel));
  }

  if (filters.verifiedOnly) {
    list = list.filter((c) => c.isVerified);
  }

  switch (filters.sort) {
    case "openings":
      list.sort((a, b) => b.openJobsCount - a.openJobsCount);
      break;
    case "newest":
      list.sort((a, b) => b.foundedYear - a.foundedYear);
      break;
    default:
      list.sort((a, b) => b.followersCount - a.followersCount);
      break;
  }

  return paginateList(list, filters.page ?? 1, filters.pageSize ?? 8);
}

/** Future DRF endpoint: GET /api/v1/companies/:slug/ */
export async function getCompanyBySlug(slug: string): Promise<Company | null> {
  return COMPANIES.find((c) => c.slug === slug) ?? null;
}

export async function getCompanyJobs(companySlug: string): Promise<Job[]> {
  return JOBS.filter((j) => j.companySlug === companySlug);
}
