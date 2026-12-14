import { apiRequest } from "./apiClient";
import type {
  ApiResult,
  BackendTokensDto,
  EmployeeRegisterPayload,
  JobSeekerRegisterPayload,
  RegistrationResponseData,
} from "@/types";

function buildRegistrationBody(
  fields: Record<string, string | undefined>,
  fileField?: { name: string; file?: File | null }
): BodyInit {
  if (fileField?.file) {
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        formData.append(key, value);
      }
    });
    formData.append(fileField.name, fileField.file);
    return formData;
  }

  const jsonPayload: Record<string, string> = {};
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      jsonPayload[key] = value;
    }
  });
  return JSON.stringify(jsonPayload);
}

/**
 * Job Seeker Registration API:
 * POST {NEXT_PUBLIC_API_BASE_URL}/register/job-seeker/
 */
export async function registerJobSeeker(
  payload: JobSeekerRegisterPayload
): Promise<ApiResult<RegistrationResponseData>> {
  const body = buildRegistrationBody(
    {
      username: payload.username.trim(),
      email: payload.email.trim(),
      password: payload.password,
      phone: payload.phone?.trim(),
      current_role: payload.current_role.trim(),
      desired_role: payload.desired_role.trim(),
      current_city: payload.current_city.trim(),
      preferred_city: payload.preferred_city.trim(),
    },
    { name: "profile_image", file: payload.profile_image }
  );

  return apiRequest<RegistrationResponseData>("/register/job-seeker/", {
    method: "POST",
    body,
  });
}

/**
 * Employee / Employer Registration API:
 * POST {NEXT_PUBLIC_API_BASE_URL}/register/employee/
 */
export async function registerEmployee(
  payload: EmployeeRegisterPayload
): Promise<ApiResult<RegistrationResponseData>> {
  const body = buildRegistrationBody(
    {
      username: payload.username.trim(),
      email: payload.email.trim(),
      password: payload.password,
      company_name: payload.company_name.trim(),
      phone: payload.phone?.trim(),
      team_size: payload.team_size || undefined,
      hq_city: payload.hq_city?.trim(),
      designation: payload.designation?.trim(),
      company_website: payload.company_website?.trim(),
      company_address: payload.company_address?.trim(),
    },
    { name: "company_logo", file: payload.company_logo }
  );

  return apiRequest<RegistrationResponseData>("/register/employee/", {
    method: "POST",
    body,
  });
}

/**
 * Unified Login API (Job Seeker + Employee):
 * POST {NEXT_PUBLIC_API_BASE_URL}/login/
 */
export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<ApiResult<RegistrationResponseData>> {
  return apiRequest<RegistrationResponseData>("/login/", {
    method: "POST",
    body: JSON.stringify({
      email: payload.email.trim(),
      password: payload.password,
    }),
  });
}

/**
 * JWT Refresh API:
 * POST {NEXT_PUBLIC_API_BASE_URL}/token/refresh/
 */
export async function refreshAccessToken(
  refresh: string
): Promise<ApiResult<Partial<BackendTokensDto> & { access: string }>> {
  return apiRequest<Partial<BackendTokensDto> & { access: string }>(
    "/token/refresh/",
    {
      method: "POST",
      body: JSON.stringify({ refresh }),
    }
  );
}
