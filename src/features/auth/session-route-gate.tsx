"use client";

import { type ReactNode, useEffect } from "react";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import { useSession } from "./session-provider";

type SessionRouteGateProps = Readonly<{
  children: ReactNode;
  mode: "guest" | "authenticated";
}>;

export function SessionRouteGate({ children, mode }: SessionRouteGateProps) {
  const router = useRouter();
  const { status, errorMessage, retrySession } = useSession();
  const redirectToDashboard = mode === "guest" && status === "authenticated";
  const redirectToLogin = mode === "authenticated" && status === "unauthenticated";

  useEffect(() => {
    if (redirectToDashboard) router.replace("/dashboard");
    if (redirectToLogin) router.replace("/auth/login");
  }, [redirectToDashboard, redirectToLogin, router]);

  if (status === "loading" || redirectToDashboard || redirectToLogin) {
    return (
      <div className="flex min-h-dvh items-center justify-center" role="status">
        Checking your session…
      </div>
    );
  }

  if (status === "error") {
    if (mode === "guest") return children;

    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
        <p role="alert">{errorMessage}</p>
        <Button onClick={() => void retrySession()}>Try again</Button>
      </div>
    );
  }

  return children;
}
