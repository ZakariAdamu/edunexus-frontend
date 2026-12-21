import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();
const defaultUrl = "https://edunexus-omega.vercel.app";
const appUrl = (process.env.NEXT_PUBLIC_APP_URL?.trim() || defaultUrl).replace(/\/+$/, "");

export const APP_CONFIG = {
  name: "EduNexus",
  tagline: "Learn · Manage · Thrive",
  url: appUrl,
  repository: "https://github.com/ZakariAdamu/edunexus-frontend",
  version: packageJson.version,
  copyright: `© ${currentYear}, EduNexus.`,
  meta: {
    title: "EduNexus | School & Learning Management",
    description:
      "EduNexus is an intelligent School Management System (SMS) and Learning Management System (LMS) designed to simplify school administration, empower educators, support students and connect parents through an integrated digital education platform.",
  },
};
