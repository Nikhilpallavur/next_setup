import { API_BASE_URL } from "./constants";
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from "./auth";

/* -----------------------------------------
   Error model
------------------------------------------ */

export type ApiErrorType =
  | "NETWORK_ERROR"
  | "SERVER_ERROR"
  | "CLIENT_ERROR"
  | "AUTH_ERROR"
  | "UNKNOWN_ERROR";

export class ApiError extends Error {
  status?: number;
  type: ApiErrorType;
  data?: unknown;

  constructor({
    message,
    status,
    type,
    data,
  }: {
    message: string;
    status?: number;
    type: ApiErrorType;
    data?: unknown;
  }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.type = type;
    this.data = data;
  }
}

/* -----------------------------------------
   Refresh token (single-flight)
------------------------------------------ */

let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  if (isRefreshing && refreshPromise) {
    return refreshPromise;
  }

  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new ApiError({
      message: "Session expired",
      type: "AUTH_ERROR",
    });
  }

  isRefreshing = true;

  refreshPromise = fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error("Refresh failed");
      }

      const data = await res.json();
      setTokens(data.accessToken, data.refreshToken);
      return data.accessToken as string;
    })
    .finally(() => {
      isRefreshing = false;
      refreshPromise = null;
    });

  return refreshPromise;
}

/* -----------------------------------------
   Fetch config type
------------------------------------------ */

type ApiFetchConfig = {
  endpoint?: string;          // relative API path
  url?: string;               // absolute URL
  options?: RequestInit;
  auth?: boolean;             // default true
  retryOnAuthFail?: boolean;  // default true
};

/* -----------------------------------------
   Core fetch wrapper
------------------------------------------ */

// eslint-disable-next-line complexity
export async function apiFetch<T>({
  endpoint,
  url,
  options,
  auth = true,
  retryOnAuthFail = true,
}: ApiFetchConfig): Promise<T> {
  try {
    if (!endpoint && !url) {
      throw new ApiError({
        message: "Either endpoint or url must be provided",
        type: "CLIENT_ERROR",
      });
    }

    const requestUrl = url ?? `${API_BASE_URL}${endpoint}`;

    const token = auth ? getAccessToken() : null;

    const res = await fetch(requestUrl, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(auth && token && { Authorization: `Bearer ${token}` }),
        ...(options?.headers ?? {}),
      },
    });

    /* ---------- 401 handling (internal APIs only) ---------- */
    if (
      res.status === 401 &&
      auth &&
      retryOnAuthFail &&
      endpoint // refresh only makes sense for internal APIs
    ) {
      try {
        const newToken = await refreshAccessToken();

        return apiFetch<T>({
          endpoint,
          options: {
            ...options,
            headers: {
              ...(options?.headers ?? {}),
              Authorization: `Bearer ${newToken}`,
            },
          },
          auth: true,
          retryOnAuthFail: false, // prevent infinite loop
        });
      } catch {
        clearTokens();

        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }

        throw new ApiError({
          message: "Session expired. Please login again.",
          status: 401,
          type: "AUTH_ERROR",
        });
      }
    }

    /* ---------- Other HTTP errors ---------- */
    if (!res.ok) {
      let errorData: unknown;

      try {
        errorData = await res.json();
      } catch {
        errorData = undefined;
      }

      throw new ApiError({
        message: res.statusText || "Request failed",
        status: res.status,
        type:
          res.status >= 500
            ? "SERVER_ERROR"
            : "CLIENT_ERROR",
        data: errorData,
      });
    }

    return (await res.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof TypeError) {
      throw new ApiError({
        message: "Network error. Please check your connection.",
        type: "NETWORK_ERROR",
      });
    }

    throw new ApiError({
      message: "Unexpected error occurred",
      type: "UNKNOWN_ERROR",
    });
  }
}
