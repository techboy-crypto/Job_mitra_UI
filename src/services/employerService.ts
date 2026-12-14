import { authorizedApiRequest } from "./apiClient";
import {
  EMPLOYER_APPLICANTS,
  EMPLOYER_INTERVIEWS,
  EMPLOYER_JOBS,
  EMPLOYER_PAYMENTS,
  EMPLOYER_STATS,
} from "@/data";
import type {
  ApiResult,
  BackendJobDetailDto,
  BackendJobPayload,
  BackendTokensDto,
  EmployerApplicant,
  EmployerDashboardStats,
  EmployerInterview,
  EmployerJobItem,
  PaymentRecord,
} from "@/types";

export async function getEmployerStats(): Promise<EmployerDashboardStats> {
  return EMPLOYER_STATS;
}

export async function getEmployerJobs(): Promise<EmployerJobItem[]> {
  return EMPLOYER_JOBS;
}

export async function getEmployerApplicants(): Promise<EmployerApplicant[]> {
  return EMPLOYER_APPLICANTS;
}

export async function getEmployerApplicantById(
  id: string
): Promise<EmployerApplicant | null> {
  return EMPLOYER_APPLICANTS.find((a) => a.id === id) ?? null;
}

export async function getEmployerInterviews(): Promise<EmployerInterview[]> {
  return EMPLOYER_INTERVIEWS;
}

export async function getEmployerPayments(): Promise<PaymentRecord[]> {
  return EMPLOYER_PAYMENTS;
}

function cleanJobPayload(
  payload: Partial<BackendJobPayload>,
  includeStatus: boolean
): Record<string, unknown> {
  const body: Record<string, unknown> = {};
  if (payload.title !== undefined) body.title = payload.title.trim();
  if (payload.description !== undefined) {
    body.description = payload.description.trim();
  }
  if (payload.responsibilities !== undefined) {
    body.responsibilities = payload.responsibilities.trim();
  }
  if (payload.requirements !== undefined) {
    body.requirements = payload.requirements.trim();
  }
  if (payload.job_type !== undefined) body.job_type = payload.job_type;
  if (payload.work_mode !== undefined) body.work_mode = payload.work_mode;
  if (payload.experience_min !== undefined) {
    body.experience_min = payload.experience_min;
  }
  if (payload.experience_max !== undefined) {
    body.experience_max = payload.experience_max;
  }
  if (payload.salary_min !== undefined) body.salary_min = payload.salary_min;
  if (payload.salary_max !== undefined) body.salary_max = payload.salary_max;
  if (payload.salary_currency !== undefined) {
    body.salary_currency = payload.salary_currency.trim().toUpperCase() || "INR";
  }
  if (payload.is_salary_disclosed !== undefined) {
    body.is_salary_disclosed = payload.is_salary_disclosed;
  }
  if (payload.country !== undefined) {
    body.country = payload.country.trim() || "India";
  }
  if (payload.state !== undefined) body.state = payload.state.trim();
  if (payload.city !== undefined) body.city = payload.city.trim();
  if (payload.skills !== undefined) body.skills = payload.skills;
  if (payload.vacancies !== undefined) body.vacancies = payload.vacancies;
  if (payload.application_deadline !== undefined) {
    body.application_deadline = payload.application_deadline || null;
  }
  if (includeStatus && payload.status !== undefined) {
    body.status = payload.status;
  }
  return body;
}

/**
 * Create Job API:
 * POST {NEXT_PUBLIC_API_BASE_URL}/jobs/create/
 * Automatically publishes via PATCH /jobs/<id>/ if status === "published"
 * because JobCreateSerializer defaults new jobs to "draft".
 */
export async function createEmployerJob(
  payload: BackendJobPayload,
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<BackendJobDetailDto>> {
  const createRes = await authorizedApiRequest<BackendJobDetailDto>(
    "/jobs/create/",
    {
      method: "POST",
      body: JSON.stringify(cleanJobPayload(payload, false)),
    },
    accessToken,
    refreshToken,
    onTokenRefresh
  );

  if (
    createRes.ok &&
    createRes.data?.id &&
    payload.status &&
    payload.status !== "draft"
  ) {
    const statusRes = await authorizedApiRequest<BackendJobDetailDto>(
      `/jobs/${createRes.data.id}/`,
      {
        method: "PATCH",
        body: JSON.stringify({ status: payload.status }),
      },
      accessToken,
      refreshToken,
      onTokenRefresh
    );
    if (statusRes.ok && statusRes.data) {
      return {
        ...statusRes,
        message: "Job created and updated successfully.",
      };
    }
    return {
      ok: true,
      data: { ...createRes.data, status: "draft" },
      message:
        "Job created as draft (status update could not be applied automatically).",
    };
  }

  return createRes;
}

/**
 * Get Job by ID API:
 * GET {NEXT_PUBLIC_API_BASE_URL}/jobs/<uuid:pk>/
 */
export async function fetchEmployerJobById(
  jobId: string,
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<BackendJobDetailDto>> {
  return authorizedApiRequest<BackendJobDetailDto>(
    `/jobs/${jobId}/`,
    { method: "GET" },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}

/**
 * Update Job by ID API:
 * PATCH {NEXT_PUBLIC_API_BASE_URL}/jobs/<uuid:pk>/
 */
export async function updateEmployerJob(
  jobId: string,
  payload: Partial<BackendJobPayload>,
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<BackendJobDetailDto>> {
  return authorizedApiRequest<BackendJobDetailDto>(
    `/jobs/${jobId}/`,
    {
      method: "PATCH",
      body: JSON.stringify(cleanJobPayload(payload, true)),
    },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}

/**
 * Delete Job by ID API:
 * DELETE {NEXT_PUBLIC_API_BASE_URL}/jobs/<uuid:pk>/
 */
export async function deleteEmployerJob(
  jobId: string,
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<null>> {
  return authorizedApiRequest<null>(
    `/jobs/${jobId}/`,
    { method: "DELETE" },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}
