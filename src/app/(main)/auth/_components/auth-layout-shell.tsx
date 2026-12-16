"use client";

import type { ReactNode } from "react";

import { usePathname } from "next/navigation";

import { AuthImagePanel } from "./auth-image-panel";

export function AuthLayoutShell({ children }: Readonly<{ children: ReactNode }>) {
  const isRegisterPage = usePathname().startsWith("/auth/register");
  const imageOrder = isRegisterPage ? "order-2" : "order-1";
  const contentOrder = isRegisterPage ? "order-1" : "order-2";

  return (
    <main className="h-dvh w-full overflow-hidden">
      <div className="grid h-full w-full gap-0 p-0 md:grid-cols-[minmax(350px,0.92fr)_minmax(0,1.08fr)] lg:grid-cols-2">
        <div className={`relative ${imageOrder} hidden h-full min-h-0 md:flex`}>
          <AuthImagePanel />
        </div>
        <div className={`relative ${contentOrder} flex h-full min-w-0`}>{children}</div>
      </div>
    </main>
  );
}
