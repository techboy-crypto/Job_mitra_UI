import { CATEGORIES, INDUSTRIES, JOBS, LOCATIONS } from "@/data";
import { paginateList } from "@/lib/utils";
import type {
  IndustrySector,
  Job,
  JobCategory,
  JobFilterParams,
  LocationCity,
  PaginatedResponse,
} from "@/types";
import { API_CONFIG, apiRequest } from "./apiClient";

/** Future DRF endpoint: GET /api/v1/jobs/ */
export async function getJobs(
  filters: JobFilterParams = {}
): Promise<PaginatedResponse<Job>> {
  if (!API_CONFIG.useMockData) {
    const res = await apiRequest<PaginatedResponse<Job>>("/jobs/");
    if (res.ok && res.data) return res.data;
  }

  let list = [...JOBS];

  if (filters.q) {
    const q = filters.q.toLowerCase().trim();
    list = list.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (filters.category && filters.category !== "All Categories") {
    const cat = filters.category.toLowerCase();
    list = list.filter(
      (job) =>
        job.category.toLowerCase().includes(cat) ||
        job.industry.toLowerCase().includes(cat)
    );
  }

  if (filters.location && filters.location !== "All Locations") {
    const loc = filters.location.toLowerCase();
    list = list.filter(
      (job) =>
        job.location.toLowerCase().includes(loc) ||
        job.state.toLowerCase().includes(loc) ||
        job.workMode.toLowerCase().includes(loc)
    );
  }

  if (filters.jobTypes?.length) {
    list = list.filter((job) => filters.jobTypes!.includes(job.jobType));
  }

  if (filters.workModes?.length) {
    list = list.filter((job) => filters.workModes!.includes(job.workMode));
  }

  if (filters.industries?.length) {
    list = list.filter((job) => filters.industries!.includes(job.industry));
  }

  if (filters.experienceLevels?.length) {
    list = list.filter((job) =>
      filters.experienceLevels!.includes(job.experienceLevel)
    );
  }

  if (filters.fresherOnly) {
    list = list.filter((job) => job.isFresherFriendly);
  }

  if (filters.salaryBand) {
    list = list.filter((job) => {
      switch (filters.salaryBand) {
        case "0-8":
          return job.salaryMaxLpa <= 10;
        case "8-15":
          return job.salaryMaxLpa >= 8 && job.salaryMinLpa <= 16;
        case "15-25":
          return job.salaryMaxLpa >= 15 && job.salaryMinLpa <= 26;
        case "25+":
          return job.salaryMaxLpa >= 25;
        default:
          return true;
      }
    });
  }

  switch (filters.sort) {
    case "salary_desc":
      list.sort((a, b) => b.salaryMaxLpa - a.salaryMaxLpa);
      break;
    case "salary_asc":
      list.sort((a, b) => a.salaryMinLpa - b.salaryMinLpa);
      break;
    case "featured":
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
      break;
    case "recent":
    default:
      list.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
      break;
  }

  return paginateList(list, filters.page ?? 1, filters.pageSize ?? 9);
}

/** Future DRF endpoint: GET /api/v1/jobs/:slug/ */
export async function getJobBySlug(slug: string): Promise<Job | null> {
  return JOBS.find((job) => job.slug === slug) ?? null;
}

export async function getFeaturedJobs(limit = 8): Promise<Job[]> {
  return JOBS.filter((job) => job.isFeatured).slice(0, limit);
}

export async function getLatestJobs(limit = 6): Promise<Job[]> {
  return [...JOBS]
    .sort((a, b) => b.postedAt.localeCompare(a.postedAt))
    .slice(0, limit);
}

export async function getFresherJobs(limit = 4): Promise<Job[]> {
  return JOBS.filter((job) => job.isFresherFriendly).slice(0, limit);
}

export async function getCategories(): Promise<JobCategory[]> {
  return CATEGORIES;
}

export async function getIndustries(): Promise<IndustrySector[]> {
  return INDUSTRIES;
}

export async function getLocations(): Promise<LocationCity[]> {
  return LOCATIONS;
}
