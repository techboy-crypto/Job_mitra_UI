import { authorizedApiRequest } from "./apiClient";
import type {
  ApiResult,
  BackendProfileData,
  BackendTokensDto,
  UpdateProfilePayload,
} from "@/types";

function buildProfileUpdateBody(payload: UpdateProfilePayload): BodyInit {
  const hasFiles =
    payload.profile_image instanceof File ||
    payload.resume instanceof File ||
    payload.company_logo instanceof File;

  const stringFields: Array<[keyof UpdateProfilePayload, string | undefined]> =
    [
      ["username", payload.username],
      ["first_name", payload.first_name],
      ["last_name", payload.last_name],
      ["phone", payload.phone],
      ["current_role", payload.current_role],
      ["desired_role", payload.desired_role],
      ["current_city", payload.current_city],
      ["preferred_city", payload.preferred_city],
      ["company_name", payload.company_name],
      ["designation", payload.designation],
      ["company_website", payload.company_website],
      ["company_address", payload.company_address],
    ];

  if (hasFiles) {
    const formData = new FormData();
    stringFields.forEach(([key, val]) => {
      if (val !== undefined) {
        const trimmed = val.trim();
        if (key === "company_name" && !trimmed) return;
        formData.append(key, trimmed);
      }
    });

    if (payload.current_salary !== undefined) {
      formData.append(
        "current_salary",
        payload.current_salary === null ? "" : String(payload.current_salary)
      );
    }
    if (payload.expected_salary !== undefined) {
      formData.append(
        "expected_salary",
        payload.expected_salary === null ? "" : String(payload.expected_salary)
      );
    }
    if (payload.experience !== undefined) {
      formData.append(
        "experience",
        payload.experience === null ? "" : String(payload.experience)
      );
    }

    if (payload.profile_image instanceof File) {
      formData.append("profile_image", payload.profile_image);
    }
    if (payload.resume instanceof File) {
      formData.append("resume", payload.resume);
    }
    if (payload.company_logo instanceof File) {
      formData.append("company_logo", payload.company_logo);
    }

    return formData;
  }

  const jsonBody: Record<string, string | number | null> = {};
  stringFields.forEach(([key, val]) => {
    if (val !== undefined) {
      const trimmed = val.trim();
      if (key === "company_name" && !trimmed) return;
      jsonBody[key] = trimmed;
    }
  });

  if (payload.current_salary !== undefined) {
    jsonBody.current_salary = payload.current_salary;
  }
  if (payload.expected_salary !== undefined) {
    jsonBody.expected_salary = payload.expected_salary;
  }
  if (payload.experience !== undefined) {
    jsonBody.experience =
      payload.experience === null || payload.experience === ""
        ? null
        : String(payload.experience).trim();
  }

  return JSON.stringify(jsonBody);
}

/**
 * Fetch Authenticated User Profile API:
 * GET {NEXT_PUBLIC_API_BASE_URL}/profile/
 */
export async function fetchProfile(
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<BackendProfileData>> {
  return authorizedApiRequest<BackendProfileData>(
    "/profile/",
    { method: "GET" },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}

/**
 * Update Authenticated User Profile API (supports raw JSON & multipart FormData):
 * PATCH {NEXT_PUBLIC_API_BASE_URL}/profile/
 */
export async function updateProfile(
  payload: UpdateProfilePayload,
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<BackendProfileData>> {
  const body = buildProfileUpdateBody(payload);
  return authorizedApiRequest<BackendProfileData>(
    "/profile/",
    {
      method: "PATCH",
      body,
    },
    accessToken,
    refreshToken,
    onTokenRefresh
  );
}
