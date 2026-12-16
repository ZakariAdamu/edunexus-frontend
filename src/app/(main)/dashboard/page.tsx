import type { Metadata } from "next";

import { DashboardHome } from "@/features/dashboard/dashboard-home";

export const metadata: Metadata = {
  title: "Dashboard | EduNexus",
  description: "Your role-based EduNexus dashboard.",
  alternates: { canonical: "/dashboard" },
};

export default function Page() {
  return <DashboardHome />;
}
