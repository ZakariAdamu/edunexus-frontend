import { apiClient } from "@/lib/api/axios";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiEnvelope } from "@/lib/api/types";

import type { DashboardData } from "./dashboard.types";

export function getDashboardData() {
  return apiClient.get<ApiEnvelope<DashboardData>>(API_ENDPOINTS.dashboard).then(({ data }) => data);
}
