import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "EduNexus",
  url: "https://edunexus.vercel.app",
  repository: "https://github.com/ZakariAdamu/edunexus-frontend",
  version: packageJson.version,
  copyright: `© ${currentYear}, EduNexus.`,
  meta: {
    title: "EduNexus — Academic & Learning Management Dashboard",
    description: "Manage courses, students, analytics, and academic operations in EduNexus.",
  },
};
