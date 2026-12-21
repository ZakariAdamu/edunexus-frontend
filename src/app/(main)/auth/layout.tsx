import type { ReactNode } from "react";

import { SessionRouteGate } from "@/features/auth/session-route-gate";

import { AuthLayoutShell } from "./_components/auth-layout-shell";

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <SessionRouteGate mode="guest">
      <AuthLayoutShell>{children}</AuthLayoutShell>
    </SessionRouteGate>
  );
}
