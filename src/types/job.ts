export type JobType =
  | "Full Time"
  | "Part Time"
  | "Contract"
  | "Internship"
  | "Freelance";

export type WorkMode = "On-site" | "Hybrid" | "Remote";

export type ExperienceLevel =
  | "Fresher (0-1 yrs)"
  | "Junior (1-3 yrs)"
  | "Mid-Level (3-6 yrs)"
  | "Senior (6-10 yrs)"
  | "Lead / Principal (10+ yrs)";

export interface Job {
  id: string;
  jobCode: string;
  slug: string;
  title: string;
  companyId: string;
  companyName: string;
  companySlug: string;
  companyInitials: string;
  companyAccent: string;
  category: string;
  industry: string;
  location: string;
  state: string;
  workMode: WorkMode;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  experienceLabel: string;
  salaryMinLpa: number;
  salaryMaxLpa: number;
  salaryDisplay: string;
  postedAt: string;
  postedLabel: string;
  deadline: string;
  openings: number;
  isFeatured: boolean;
  isFresherFriendly: boolean;
  isUrgent?: boolean;
  summary: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  benefits: string[];
  workingHours: string;
  education: string;
  recruiterName: string;
  recruiterEmail: string;
}

export interface JobFilterParams {
  q?: string;
  category?: string;
  location?: string;
  jobTypes?: JobType[];
  workModes?: WorkMode[];
  industries?: string[];
  experienceLevels?: ExperienceLevel[];
  salaryBand?: string;
  fresherOnly?: boolean;
  sort?: "recent" | "salary_desc" | "salary_asc" | "featured";
  page?: number;
  pageSize?: number;
}

export interface JobCategory {
  id: string;
  slug: string;
  name: string;
  openJobs: number;
  iconName: string;
  accentBg: string;
  accentColor: string;
  description: string;
  popularRoles: string[];
}

export interface IndustrySector {
  id: string;
  slug: string;
  name: string;
  openJobs: number;
  iconName: string;
}

export interface LocationCity {
  id: string;
  slug: string;
  city: string;
  state: string;
  openJobs: number;
  topIndustries: string[];
  averagePackageLpa: string;
  tagline: string;
  gradientClass: string;
}

export interface JobAlert {
  id: string;
  title: string;
  keywords: string;
  locations: string;
  jobType: JobType;
  frequency: "Instant" | "Daily" | "Weekly";
  minSalaryLpa: string;
  deliveryChannel: "Email" | "In-app" | "WhatsApp & SMS";
  notes?: string;
  isActive: boolean;
  matchedJobsCount: number;
  createdAt: string;
}
