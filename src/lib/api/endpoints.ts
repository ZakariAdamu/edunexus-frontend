export const API_ENDPOINTS = {
  auth: {
    register: "/api/users/self-register",
    login: "/api/users/login",
    currentUser: "/api/users/me",
    logout: "/api/users/logout",
    refresh: "/api/users/refresh",
    verifyEmail: "/api/users/verify-email",
    resendVerification: "/api/users/resend-verification-code",
  },
  dashboard: "/api/dashboard",
} as const;
