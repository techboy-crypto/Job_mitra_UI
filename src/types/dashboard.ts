export interface CandidateDashboardProfileDto {
  id: string;
  username: string;
  email: string;
  phone: string | null;
  current_role: string | null;
  desired_role: string | null;
  current_city: string | null;
  preferred_city: string | null;
  has_resume: boolean;
  profile_completion: number;
}

export interface CandidateDashboardStatsDto {
  applied_count: number;
  saved_count: number;
  upcoming_interviews_count: number;
}

export interface CandidateApplicationSummaryDto {
  id: string;
  job_id: string;
  job_title: string;
  company_name: string;
  city: string;
  work_mode: string;
  job_type: string;
  salary_min: string | number | null;
  salary_max: string | number | null;
  status: string;
  status_label: string;
  stage_note: string;
  resume_title: string;
  applied_at: string;
}

export interface DashboardInterviewDto {
  id: string;
  application_id: string;
  job_title: string;
  company_name: string;
  candidate_username: string;
  round_name: string;
  scheduled_date: string;
  scheduled_time: string;
  mode: string;
  mode_label: string;
  interviewer_name: string;
  meeting_link_or_address: string;
  prep_notes: string;
  status: string;
  status_label: string;
}

export interface BackendJobListItemDto {
  id: string;
  title: string;
  description: string;
  job_type: string;
  work_mode: string;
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
  status: string;
  is_featured: boolean;
  created_at: string;
  company_name: string;
  company_logo: string | null;
  hq_city: string | null;
  team_size: string | null;
}

export interface CandidateDashboardResponseData {
  profile: CandidateDashboardProfileDto;
  stats: CandidateDashboardStatsDto;
  recent_applications: CandidateApplicationSummaryDto[];
  upcoming_interviews: DashboardInterviewDto[];
  recommended_jobs: BackendJobListItemDto[];
}

export interface EmployerDashboardCompanyDto {
  id: string;
  company_name: string;
  designation: string;
  hq_city: string | null;
  team_size: string | null;
  is_verified: boolean;
  email: string;
}

export interface EmployerDashboardStatsDto {
  open_jobs: number;
  draft_jobs: number;
  total_applicants: number;
  shortlisted_count: number;
  interviews_scheduled: number;
}

export interface EmployerDashboardJobSummaryDto {
  id: string;
  title: string;
  job_type: string;
  work_mode: string;
  city: string;
  state: string;
  salary_min: string | number | null;
  salary_max: string | number | null;
  salary_currency: string;
  status: string;
  is_featured: boolean;
  applicants_count: number;
  shortlisted_count: number;
  created_at: string;
}

export interface EmployerApplicantSummaryDto {
  id: string;
  candidate_id: string;
  candidate_username: string;
  candidate_email: string;
  current_role: string | null;
  current_city: string | null;
  experience: string | number | null;
  expected_salary: number | null;
  job_id: string;
  job_title: string;
  status: string;
  status_label: string;
  resume_title: string;
  applied_at: string;
}

export interface EmployerDashboardResponseData {
  company: EmployerDashboardCompanyDto;
  stats: EmployerDashboardStatsDto;
  recent_jobs: EmployerDashboardJobSummaryDto[];
  recent_applicants: EmployerApplicantSummaryDto[];
  upcoming_interviews: DashboardInterviewDto[];
}
