import axios from "axios";

export type ApiFieldErrors = Record<string, string>;

export class ApiError extends Error {
  readonly status?: number;
  readonly fieldErrors: ApiFieldErrors;

  constructor(message: string, status?: number, fieldErrors: ApiFieldErrors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readFieldErrors(details: unknown): ApiFieldErrors {
  if (!isRecord(details)) return {};

  const candidate = details.errors ?? details.fields;
  if (!isRecord(candidate)) return {};

  return Object.fromEntries(
    Object.entries(candidate).flatMap(([field, value]) => {
      if (typeof value === "string") return [[field, value]];
      if (Array.isArray(value) && typeof value[0] === "string") {
        return [[field, value[0]]];
      }
      return [];
    }),
  );
}

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const response = error.response?.data;
    const message = isRecord(response) && typeof response.message === "string" ? response.message : undefined;
    const details = isRecord(response) ? response.details : undefined;

    if (status !== undefined && status >= 500) {
      return new ApiError("The service is temporarily unavailable. Please try again later.", status);
    }
    if (status === undefined) {
      const offlineMessage =
        error.code === "ECONNABORTED" || error.code === "ETIMEDOUT"
          ? "The request timed out. Please try again."
          : "Unable to reach the service. Check your connection and try again.";
      return new ApiError(offlineMessage, undefined);
    }

    return new ApiError(message ?? "The request could not be completed.", status, readFieldErrors(details));
  }

  return new ApiError("The request could not be completed.");
}
