import type { JobType, WorkMode } from "./job";

export type ApplicationStatus =
  | "Applied"
  | "Under Review"
  | "Shortlisted"
  | "Interview Scheduled"
  | "Offer Received"
  | "Archived";

export interface CandidateListingItem {
  id: string;
  slug: string;
  name: string;
  initials: string;
  accentColor: string;
  headline: string;
  experienceYears: number;
  location: string;
  availability: "Immediately available" | "15 days notice" | "30 days notice" | "Open to fractional";
  availabilityBadge: "Open to work" | "Interviewing" | "Immediate joiner";
  workModel: WorkMode;
  openToRelocate: boolean;
  industryFocus: string;
  expertiseFocus: string;
  expectedSalary: string;
  currentSalary: string;
  summary: string;
  skills: string[];
  tools: string[];
  languages: string[];
  isVerified: boolean;
  education: string;
  currentCompany: string;
  highlights: Array<{ metric: string; label: string }>;
  caseStudies: Array<{ title: string; summary: string; tag: string }>;
  references: Array<{ quote: string; author: string; role: string }>;
}

export interface CandidateFilterParams {
  q?: string;
  location?: string;
  skill?: string;
  openToRelocate?: boolean;
  experienceBands?: string[];
  availabilities?: string[];
  expertise?: string[];
  workModels?: WorkMode[];
  sort?: "relevant" | "experience" | "availability" | "salary";
  page?: number;
  pageSize?: number;
}

export interface ResumeDocument {
  id: string;
  title: string;
  fileName: string;
  templateStyle: "Minimal ATS" | "Modern Visual" | "Executive" | "Fresher Clean";
  isDefault: boolean;
  updatedAt: string;
  downloadsCount: number;
  usedInApplications: number;
  notes?: string;
}

export interface ResumeProject {
  id: string;
  title: string;
  role: string;
  startDate: string;
  endDate: string;
  isOngoing: boolean;
  url?: string;
  description: string;
}

export interface ResumeExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface ResumeEducation {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  grade?: string;
}

export interface ResumeSkill {
  id: string;
  name: string;
  yearsLabel: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

export interface ResumeLanguage {
  id: string;
  name: string;
  proficiency: "Basic" | "Conversational" | "Fluent" | "Native";
}

export interface CandidateProfile {
  id: string;
  fullName: string;
  initials: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  preferredLocations: string;
  website: string;
  portfolioUrl: string;
  summary: string;
  experienceLevel: string;
  currentCompany: string;
  noticePeriod: string;
  desiredEmployment: JobType;
  expectedSalary: string;
  workPreference: WorkMode | "Remote friendly";
  targetRoles: string;
  skills: string[];
  openToWork: boolean;
  profileCompletion: number;
  profileViews: number;
  visibility: {
    recruiterSearch: boolean;
    publicLink: boolean;
    searchIndexing: boolean;
  };
  socialLinks: {
    linkedin: string;
    github: string;
    dribbble: string;
    twitter: string;
  };
  cvs: ResumeDocument[];
  projects: ResumeProject[];
  experiences: ResumeExperience[];
  education: ResumeEducation[];
  skillRecords: ResumeSkill[];
  languages: ResumeLanguage[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobSlug: string;
  jobTitle: string;
  companyName: string;
  companyInitials: string;
  companyAccent: string;
  location: string;
  jobType: JobType;
  salaryDisplay: string;
  appliedAt: string;
  status: ApplicationStatus;
  stageNote: string;
  recruiterName: string;
  resumeUsed: string;
  coverNote: string;
  timeline: Array<{
    step: string;
    date: string;
    completed: boolean;
    detail: string;
  }>;
}

export interface InterviewSchedule {
  id: string;
  jobTitle: string;
  companyName: string;
  companyInitials: string;
  companyAccent: string;
  roundName: string;
  dateLabel: string;
  timeLabel: string;
  mode: "Video Call (Google Meet)" | "Video Call (Zoom)" | "On-site Office" | "Phone Screen";
  interviewerName: string;
  interviewerRole: string;
  meetingLinkOrAddress: string;
  status: "Upcoming" | "Completed" | "Reschedule Requested";
  prepNotes: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: "Application" | "Interview" | "Job Alert" | "Profile" | "System";
  timestamp: string;
  isRead: boolean;
  actionHref?: string;
}

export interface ChatMessage {
  id: string;
  from: "me" | "them";
  text: string;
  timestamp: string;
}

export interface MessageThread {
  id: string;
  contactName: string;
  companyOrRole: string;
  subject: string;
  statusLabel: string;
  lastUpdated: string;
  unreadCount: number;
  messages: ChatMessage[];
}
