import { authorizedApiRequest } from "./apiClient";
import type {
  ApiResult,
  BackendTokensDto,
  CandidateDashboardResponseData,
  EmployerDashboardResponseData,
} from "@/types";

/**
 * Candidate Dashboard API:
 * GET {NEXT_PUBLIC_API_BASE_URL}/dashboard/candidate/
 */
export async function fetchCandidateDashboard(
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<CandidateDashboardResponseData>> {
  return authorizedApiRequest<CandidateDashboardResponseData>(
    "/dashboard/candidate/",
    { method: "GET" },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}

/**
 * Employer Dashboard API:
 * GET {NEXT_PUBLIC_API_BASE_URL}/dashboard/employer/
 */
export async function fetchEmployerDashboard(
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<EmployerDashboardResponseData>> {
  return authorizedApiRequest<EmployerDashboardResponseData>(
    "/dashboard/employer/",
    { method: "GET" },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}
