"use client";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { normalizeApiError } from "@/lib/api/api-error";

import { logout } from "./auth.api";
import { useSession } from "./session-provider";

export function useLogout() {
  const router = useRouter();
  const { clearSession } = useSession();

  return async function handleLogout() {
    try {
      const response = await logout();
      toast.success(response.message);
      clearSession();
      router.replace("/auth/login");
    } catch (error: unknown) {
      const apiError = normalizeApiError(error);
      toast.error(apiError.message);
      if (apiError.status === 401) {
        clearSession();
        router.replace("/auth/login");
      }
    }
  };
}
