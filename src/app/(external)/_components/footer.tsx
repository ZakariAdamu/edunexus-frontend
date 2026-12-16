import Link from "next/link";

import { GraduationCap } from "lucide-react";
import { siGithub } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { APP_CONFIG } from "@/config/app-config";

export function Footer() {
  return (
    <footer className="border-border bg-background border-t px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_0.6fr_0.6fr]">
        <div className="max-w-sm">
          <Link className="text-foreground flex items-center gap-2.5" href="/" aria-label="EduNexus home">
            <span className="relative grid size-8 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-300/10">
              <GraduationCap className="size-4 text-cyan-300" />
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">EduNexus</span>
          </Link>
          <p className="mt-1 text-xs font-medium text-cyan-300">{APP_CONFIG.tagline}</p>
          <p className="text-muted-foreground mt-4 text-sm leading-6">
            An intelligent ecosystem for school administration, academic management and learning.
          </p>
        </div>

        <div>
          <p className="text-foreground text-sm font-medium">Platform</p>
          <div className="text-muted-foreground mt-4 flex flex-col gap-3 text-sm">
            <a className="hover:text-foreground" href="#platform">
              Platform
            </a>
            <a className="hover:text-foreground" href="#ai">
              AI capabilities
            </a>
            <a className="hover:text-foreground" href="#how-it-works">
              How it works
            </a>
            <a className="hover:text-foreground" href="#faq">
              FAQ
            </a>
          </div>
        </div>

        <div>
          <p className="text-foreground text-sm font-medium">Connect</p>
          <div className="text-muted-foreground mt-4 flex flex-col gap-3 text-sm">
            <Link className="hover:text-foreground" href="/auth/v2/login">
              Sign in
            </Link>
            <a
              className="hover:text-foreground inline-flex items-center gap-2"
              href={APP_CONFIG.repository}
              target="_blank"
              rel="noreferrer"
            >
              <SimpleIcon icon={siGithub} aria-hidden className="size-4 fill-current" />
              GitHub
            </a>
          </div>
        </div>
      </div>
      <div className="border-border text-muted-foreground mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>{APP_CONFIG.copyright}</p>
        <p>AI-assisted workflows include educator review and validation.</p>
      </div>
    </footer>
  );
}
