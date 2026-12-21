"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

import { usePathname } from "next/navigation";

import { normalizeApiError } from "@/lib/api/api-error";

import { getCurrentUser } from "./auth.api";
import type { AuthUser } from "./auth.types";

export type SessionStatus = "loading" | "authenticated" | "unauthenticated" | "error";

interface SessionContextValue {
  user: AuthUser | null;
  status: SessionStatus;
  errorMessage: string | null;
  setAuthenticatedUser: (user: AuthUser) => void;
  clearSession: () => void;
  retrySession: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<SessionStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const shouldCheckSession = pathname.startsWith("/auth") || pathname.startsWith("/dashboard");

    if (!shouldCheckSession) {
      setUser(null);
      setErrorMessage(null);
      setStatus("unauthenticated");
      return () => {
        active = false;
      };
    }

    setStatus("loading");
    void getCurrentUser()
      .then(({ data }) => {
        if (!active) return;
        setUser(data.user);
        setErrorMessage(null);
        setStatus("authenticated");
      })
      .catch((error: unknown) => {
        if (!active) return;
        const apiError = normalizeApiError(error);
        setUser(null);
        if (apiError.status === 401) {
          setErrorMessage(null);
          setStatus("unauthenticated");
          return;
        }
        setErrorMessage(apiError.message);
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  function setAuthenticatedUser(authenticatedUser: AuthUser) {
    setUser(authenticatedUser);
    setErrorMessage(null);
    setStatus("authenticated");
  }

  function clearSession() {
    setUser(null);
    setErrorMessage(null);
    setStatus("unauthenticated");
  }

  async function retrySession() {
    setStatus("loading");
    try {
      const { data } = await getCurrentUser();
      setAuthenticatedUser(data.user);
    } catch (error: unknown) {
      const apiError = normalizeApiError(error);
      setUser(null);
      if (apiError.status === 401) {
        setErrorMessage(null);
        setStatus("unauthenticated");
        return;
      }
      setErrorMessage(apiError.message);
      setStatus("error");
    }
  }

  return (
    <SessionContext.Provider
      value={{
        user,
        status,
        errorMessage,
        setAuthenticatedUser,
        clearSession,
        retrySession,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within SessionProvider");
  }
  return context;
}
