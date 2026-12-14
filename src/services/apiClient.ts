import type { ApiResult, BackendTokensDto } from "@/types";

const RAW_API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

/**
 * Central API configuration powered by Next.js environment variables.
 * All backend routes append cleanly to this base URL.
 */
export const API_CONFIG = {
  baseUrl: RAW_API_BASE_URL,
  useMockData: process.env.NEXT_PUBLIC_USE_MOCK_API !== "false",
};

/**
 * Resolves a Django FileField / ImageField path into a browser-usable URL.
 */
export function resolveBackendMediaUrl(
  mediaPath?: string | null
): string | null {
  if (!mediaPath || !mediaPath.trim()) return null;
  const cleaned = mediaPath.trim();
  if (/^https?:\/\//i.test(cleaned) || cleaned.startsWith("data:")) {
    return cleaned;
  }
  if (!API_CONFIG.baseUrl) return cleaned;
  return `${API_CONFIG.baseUrl}${cleaned.startsWith("/") ? "" : "/"}${cleaned}`;
}

function normalizeFieldErrors(
  rawErrors: unknown
): Record<string, string[]> | undefined {
  if (!rawErrors || typeof rawErrors !== "object" || Array.isArray(rawErrors)) {
    return undefined;
  }

  const normalized: Record<string, string[]> = {};
  for (const [key, val] of Object.entries(rawErrors)) {
    if (Array.isArray(val)) {
      const messages = val.map((item) => String(item)).filter(Boolean);
      if (messages.length > 0) normalized[key] = messages;
    } else if (typeof val === "string" && val.trim()) {
      normalized[key] = [val.trim()];
    }
  }

  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<ApiResult<T>> {
  if (!API_CONFIG.baseUrl) {
    return {
      ok: false,
      error: {
        status: 0,
        code: "CONFIG_ERROR",
        message:
          "Backend API base URL is missing. Set NEXT_PUBLIC_API_BASE_URL in .env.",
      },
    };
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;

  const headers: HeadersInit = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers ?? {}),
  };

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${normalizedEndpoint}`, {
      ...options,
      headers,
    });

    const json = await response.json().catch(() => null);

    if (!response.ok || json?.success === false) {
      const rawErrors = json?.errors ?? (response.status === 400 ? json : undefined);
      const fieldErrors = normalizeFieldErrors(rawErrors);

      let generalMessage =
        json?.detail ??
        json?.message ??
        (response.status >= 500
          ? "Server error occurred while processing your request. Please try again later."
          : "Request failed. Please review your details and try again.");

      if (fieldErrors?.non_field_errors?.length) {
        generalMessage = fieldErrors.non_field_errors[0];
      } else if (Array.isArray(rawErrors) && rawErrors.length > 0) {
        generalMessage = String(rawErrors[0]);
      }

      return {
        ok: false,
        error: {
          status: response.status,
          code: json?.code ?? `HTTP_${response.status || "ERROR"}`,
          message: generalMessage,
          fieldErrors,
        },
      };
    }

    return {
      ok: true,
      message: typeof json?.message === "string" ? json.message : undefined,
      data: (json && "data" in json ? json.data : json) as T,
    };
  } catch {
    return {
      ok: false,
      error: {
        status: 0,
        code: "NETWORK_ERROR",
        message:
          "Unable to reach the JobMitra backend server. Verify Django is running and CORS allows this origin.",
      },
    };
  }
}

/**
 * Authenticated request wrapper that automatically attempts a JWT refresh
 * via POST /token/refresh/ once on HTTP 401 before retrying.
 */
export async function authorizedApiRequest<T>(
  endpoint: string,
  options: RequestInit,
  accessToken: string,
  refreshToken?: string,
  onTokenRefresh?: (tokens: BackendTokensDto) => void
): Promise<ApiResult<T>> {
  const res = await apiRequest<T>(endpoint, options, accessToken);

  if (
    !res.ok &&
    res.error?.status === 401 &&
    refreshToken &&
    refreshToken.trim() !== ""
  ) {
    const refreshed = await apiRequest<
      Partial<BackendTokensDto> & { access: string }
    >("/token/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh: refreshToken }),
    });

    if (refreshed.ok && refreshed.data?.access) {
      const nextTokens: BackendTokensDto = {
        access: refreshed.data.access,
        refresh: refreshed.data.refresh ?? refreshToken,
      };
      onTokenRefresh?.(nextTokens);
      return apiRequest<T>(endpoint, options, nextTokens.access);
    }
  }

  return res;
}
