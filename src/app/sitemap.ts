import type { MetadataRoute } from "next";

import { APP_CONFIG } from "@/config/app-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", APP_CONFIG.url).href }];
}
