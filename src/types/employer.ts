import type { JobType, WorkMode } from "./job";

export type ApplicantStatus =
  | "New"
  | "Under Review"
  | "Shortlisted"
  | "Interview"
  | "Rejected"
  | "Hired";

export type EmployerJobStatus = "Active" | "Paused" | "Draft" | "Closed";

export interface EmployerDashboardStats {
  openJobs: number;
  totalApplicants: number;
  shortlistedCount: number;
  interviewsScheduled: number;
  followers: number;
  unreadMessages: number;
}

export interface EmployerJobItem {
  id: string;
  jobCode: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  jobType: JobType;
  salaryDisplay: string;
  experienceLabel: string;
  applicantsCount: number;
  shortlistedCount: number;
  viewsCount: number;
  postedAt: string;
  expiresAt: string;
  status: EmployerJobStatus;
  isFeatured: boolean;
}

export interface EmployerApplicant {
  id: string;
  candidateSlug: string;
  name: string;
  initials: string;
  accentColor: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  experienceYears: number;
  currentCompany: string;
  expectedSalary: string;
  noticePeriod: string;
  appliedJobId: string;
  appliedJobTitle: string;
  appliedDate: string;
  matchScore: number;
  status: ApplicantStatus;
  skills: string[];
  resumeTitle: string;
  coverLetter: string;
  notes?: string;
}

export interface EmployerInterview {
  id: string;
  applicantId: string;
  candidateName: string;
  candidateInitials: string;
  jobTitle: string;
  round: string;
  date: string;
  time: string;
  mode: "Google Meet" | "Zoom" | "In-person" | "Phone";
  panelists: string;
  status: "Scheduled" | "Completed" | "Pending Confirmation" | "Cancelled";
  meetingLink?: string;
}

export interface PostJobPayload {
  title: string;
  department: string;
  category: string;
  location: string;
  workMode: WorkMode;
  jobType: JobType;
  salaryRange: string;
  seniority: string;
  experience: string;
  openings: number;
  fresherFriendly: boolean;
  summary: string;
  responsibilities: string;
  skills: string;
  applicationEmail: string;
  externalApplyUrl?: string;
  allowQuickApply: boolean;
  status: "Active" | "Draft";
}

export interface PackagePlan {
  id: string;
  audience: "employer" | "candidate";
  name: string;
  description: string;
  monthlyPriceInr: number;
  annualPriceInr: number;
  isPopular?: boolean;
  isCurrent?: boolean;
  ctaLabel: string;
  features: Array<{ text: string; included: boolean }>;
}

export type BackendJobType =
  | "full_time"
  | "part_time"
  | "contract"
  | "internship"
  | "freelance";

export type BackendWorkMode = "onsite" | "remote" | "hybrid";

export type BackendJobStatus = "draft" | "published" | "closed";

export interface BackendJobPayload {
  title: string;
  description: string;
  responsibilities?: string;
  requirements?: string;
  job_type: BackendJobType;
  work_mode: BackendWorkMode;
  experience_min: number;
  experience_max: number;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  is_salary_disclosed: boolean;
  country: string;
  state: string;
  city: string;
  skills: string[];
  vacancies: number;
  application_deadline: string | null;
  status?: BackendJobStatus;
}

export interface BackendJobDetailDto {
  id: string;
  title: string;
  description: string;
  responsibilities: string;
  requirements: string;
  job_type: BackendJobType;
  work_mode: BackendWorkMode;
  experience_min: number;
  experience_max: number;
  salary_min: string | number | null;
  salary_max: string | number | null;
  salary_currency: string;
  is_salary_disclosed: boolean;
  country: string;
  state: string;
  city: string;
  skills: string[];
  vacancies: number;
  application_deadline: string | null;
  status?: BackendJobStatus;
}

export interface PaymentRecord {
  id: string;
  invoiceNumber: string;
  date: string;
  description: string;
  amountInr: number;
  method: string;
  status: "Paid" | "Promo" | "Pending" | "Refunded";
}
