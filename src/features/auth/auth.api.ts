import { apiClient } from "@/lib/api/axios";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiEnvelope } from "@/lib/api/types";

import type { AuthUser, EmailCodePayload, LoginPayload, RegisterPayload } from "./auth.types";

interface UserResponse {
  user: AuthUser;
}

export function registerStudent(payload: RegisterPayload) {
  return apiClient.post<ApiEnvelope<UserResponse>>(API_ENDPOINTS.auth.register, payload).then(({ data }) => data);
}

export function login(payload: LoginPayload) {
  return apiClient.post<ApiEnvelope<UserResponse>>(API_ENDPOINTS.auth.login, payload).then(({ data }) => data);
}

export function getCurrentUser() {
  return apiClient.get<ApiEnvelope<UserResponse>>(API_ENDPOINTS.auth.currentUser).then(({ data }) => data);
}

export function verifyEmail(payload: EmailCodePayload) {
  return apiClient.post<ApiEnvelope<null>>(API_ENDPOINTS.auth.verifyEmail, payload).then(({ data }) => data);
}

export function resendVerificationCode(payload: Pick<EmailCodePayload, "email">) {
  return apiClient.post<ApiEnvelope<null>>(API_ENDPOINTS.auth.resendVerification, payload).then(({ data }) => data);
}

export function logout() {
  return apiClient.post<ApiEnvelope<null>>(API_ENDPOINTS.auth.logout).then(({ data }) => data);
}
