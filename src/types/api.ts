export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  page: number;
  pageSize: number;
  totalPages: number;
  results: T[];
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

export interface ApiResult<T> {
  ok: boolean;
  message?: string;
  data?: T;
  error?: ApiError;
}

export type SortDirection = "asc" | "desc";
