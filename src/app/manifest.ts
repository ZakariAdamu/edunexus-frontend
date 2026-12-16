import type { MetadataRoute } from "next";

import { APP_CONFIG } from "@/config/app-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_CONFIG.name,
    short_name: APP_CONFIG.name,
    description: APP_CONFIG.meta.description,
    start_url: APP_CONFIG.url,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
  };
}
