import {
  CANDIDATE_ALERTS,
  CANDIDATE_APPLICATIONS,
  CANDIDATE_INTERVIEWS,
  CANDIDATE_MESSAGES,
  CANDIDATE_NOTIFICATIONS,
  CANDIDATE_PAYMENTS,
  DEMO_CANDIDATE_PROFILE,
  PUBLIC_CANDIDATES,
} from "@/data";
import { paginateList } from "@/lib/utils";
import type {
  CandidateFilterParams,
  CandidateListingItem,
  CandidateProfile,
  InterviewSchedule,
  JobAlert,
  JobApplication,
  MessageThread,
  NotificationItem,
  PaginatedResponse,
  PaymentRecord,
} from "@/types";

/** Future DRF endpoint: GET /api/v1/candidates/ */
export async function getPublicCandidates(
  filters: CandidateFilterParams = {}
): Promise<PaginatedResponse<CandidateListingItem>> {
  let list = [...PUBLIC_CANDIDATES];

  if (filters.q) {
    const q = filters.q.toLowerCase().trim();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (filters.location && filters.location !== "All Locations") {
    const loc = filters.location.toLowerCase();
    list = list.filter(
      (c) =>
        c.location.toLowerCase().includes(loc) ||
        c.workModel.toLowerCase().includes(loc)
    );
  }

  if (filters.openToRelocate) {
    list = list.filter((c) => c.openToRelocate);
  }

  if (filters.workModels?.length) {
    list = list.filter((c) => filters.workModels!.includes(c.workModel));
  }

  return paginateList(list, filters.page ?? 1, filters.pageSize ?? 8);
}

export async function getCandidateBySlug(
  slug: string
): Promise<CandidateListingItem | null> {
  return PUBLIC_CANDIDATES.find((c) => c.slug === slug) ?? null;
}

export async function getDemoCandidateProfile(): Promise<CandidateProfile> {
  return DEMO_CANDIDATE_PROFILE;
}

export async function getCandidateApplications(): Promise<JobApplication[]> {
  return CANDIDATE_APPLICATIONS;
}

export async function getCandidateInterviews(): Promise<InterviewSchedule[]> {
  return CANDIDATE_INTERVIEWS;
}

export async function getCandidateNotifications(): Promise<NotificationItem[]> {
  return CANDIDATE_NOTIFICATIONS;
}

export async function getCandidateAlerts(): Promise<JobAlert[]> {
  return CANDIDATE_ALERTS;
}

export async function getCandidateMessages(): Promise<MessageThread[]> {
  return CANDIDATE_MESSAGES;
}

export async function getCandidatePayments(): Promise<PaymentRecord[]> {
  return CANDIDATE_PAYMENTS;
}
