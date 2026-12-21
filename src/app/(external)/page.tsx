import type { Metadata } from "next";

import { APP_CONFIG } from "@/config/app-config";

import { Footer } from "./_components/footer";
import { HeroSection } from "./_components/hero-section";
import {
  AIShowcase,
  FAQSection,
  FinalCTA,
  HowItWorks,
  LMSShowcase,
  PlatformCapabilities,
  SchoolManagementShowcase,
} from "./_components/landing-sections";
import { SiteHeader } from "./_components/site-header";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: APP_CONFIG.meta.title,
  description: APP_CONFIG.meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: APP_CONFIG.name,
    locale: "en_US",
    url: "/",
    title: APP_CONFIG.meta.title,
    description: APP_CONFIG.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: APP_CONFIG.meta.title,
    description: APP_CONFIG.meta.description,
  },
};

export default function Home() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${APP_CONFIG.url}/#website`,
        name: APP_CONFIG.name,
        description: APP_CONFIG.meta.description,
        url: APP_CONFIG.url,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${APP_CONFIG.url}/#application`,
        name: APP_CONFIG.name,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        description: APP_CONFIG.meta.description,
        url: APP_CONFIG.url,
        codeRepository: APP_CONFIG.repository,
      },
    ],
  };

  return (
    <main
      className={`${styles.landing} bg-background text-foreground min-h-screen overflow-x-hidden`}
      data-landing-page
    >
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD uses app configuration with HTML-sensitive characters escaped.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <HeroSection />
      <PlatformCapabilities />
      <AIShowcase />
      <SchoolManagementShowcase />
      <LMSShowcase />
      <HowItWorks />
      <FinalCTA />
      <FAQSection />
      <Footer />
    </main>
  );
}
