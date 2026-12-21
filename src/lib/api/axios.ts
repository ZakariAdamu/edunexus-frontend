import axios, { type InternalAxiosRequestConfig } from "axios";

import { ApiError, normalizeApiError } from "./api-error";
import { API_ENDPOINTS } from "./endpoints";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_DEV_URL || process.env.NEXT_PUBLIC_API_BASE_PROD_URL?.trim().replace(/\/+$/, "");

export const apiClient = axios.create({
  baseURL: apiBaseUrl || undefined,
  timeout: 15_000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

type RetryableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const noRefreshPaths = [
  API_ENDPOINTS.auth.login,
  API_ENDPOINTS.auth.register,
  API_ENDPOINTS.auth.refresh,
  API_ENDPOINTS.auth.verifyEmail,
  API_ENDPOINTS.auth.resendVerification,
];

let refreshInFlight: Promise<void> | null = null;

apiClient.interceptors.request.use((config) => {
  if (!apiBaseUrl) {
    return Promise.reject(new ApiError("NEXT_PUBLIC_API_BASE_URL is not configured."));
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const request = error.config as RetryableRequestConfig | undefined;
      const isExcluded = noRefreshPaths.some((path) => request?.url?.includes(path));

      if (error.response?.status === 401 && request && !request._retry && !isExcluded) {
        request._retry = true;
        try {
          refreshInFlight ??= apiClient
            .post(API_ENDPOINTS.auth.refresh)
            .then(() => undefined)
            .finally(() => {
              refreshInFlight = null;
            });
          await refreshInFlight;
          return apiClient.request(request);
        } catch {
          refreshInFlight = null;
        }
      }
    }

    return Promise.reject(normalizeApiError(error));
  },
);
