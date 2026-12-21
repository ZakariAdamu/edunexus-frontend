import Link from "next/link";

import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

import { HeroSceneLoader } from "./hero-scene-loader";

export function HeroSection() {
  return (
    <section className="border-border relative isolate flex min-h-215 items-center overflow-hidden border-b pt-24 lg:min-h-190 lg:pt-18">
      <div className="absolute inset-0 -z-20 bg-blue-500/5 dark:bg-indigo-950/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_45%,transparent_45%,var(--color-background)_78%)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <div className="border-border bg-card/70 text-primary mb-7 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide">
            <Sparkles className="size-3.5 text-cyan-300" />
            AI-powered education platform
          </div>
          <h1 className="text-foreground max-w-190 text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[72px]">
            Intelligent Education.{" "}
            <span className="bg-linear-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Limitless Possibilities.
            </span>
          </h1>
          <p className="text-muted-foreground mt-7 max-w-xl text-lg leading-8">
            One intelligent ecosystem for managing schools, empowering educators and transforming how students learn.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-5">
              <Link href="/auth/v2/register" prefetch={false}>
                Get started <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border bg-card/70 text-foreground hover:bg-accent h-11 px-5"
            >
              <Link href="#platform">Explore the platform</Link>
            </Button>
          </div>
          <p className="text-muted-foreground mt-5 text-xs">Built for institutions, educators and learners.</p>
        </div>

        <div className="relative mx-auto w-full max-w-155">
          <div className="absolute inset-[12%] -z-10 rounded-full bg-blue-500/10 blur-3xl" />
          <HeroSceneLoader />

          <div className="border-border bg-card/90 absolute top-[18%] left-0 hidden w-44 rounded-2xl border p-3 shadow-2xl backdrop-blur-xl sm:block lg:-left-8">
            <div className="text-muted-foreground flex items-center justify-between text-[10px]">
              <span>AI Examination</span>
              <span className="rounded-full bg-cyan-300/10 px-2 py-1 text-cyan-300">Drafting</span>
            </div>
            <p className="text-card-foreground mt-3 text-sm font-medium">Mathematics</p>
            <div className="bg-muted mt-2 h-1.5 overflow-hidden rounded-full">
              <div className="h-full w-[68%] rounded-full bg-cyan-300" />
            </div>
          </div>

          <div className="border-border bg-card/90 absolute top-[14%] right-0 hidden w-48 rounded-2xl border p-3 shadow-2xl backdrop-blur-xl sm:block lg:-right-5">
            <div className="text-muted-foreground text-[10px]">Student performance</div>
            <p className="text-card-foreground mt-1 text-lg font-semibold">Academic progress</p>
            <div role="img" className="mt-3 flex h-12 items-end gap-1.5" aria-label="Illustrative performance trend">
              {[28, 38, 34, 46, 58, 54, 66, 72].map((height) => (
                <span
                  key={height}
                  className="flex-1 rounded-t-sm bg-linear-to-t from-blue-600 to-cyan-300"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div className="border-border bg-card/90 absolute right-[2%] bottom-[10%] hidden w-44 rounded-2xl border p-3 shadow-2xl backdrop-blur-xl sm:block lg:-right-8">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-violet-400" />
              <span className="text-muted-foreground text-[10px]">Learning analytics</span>
            </div>
            <p className="text-card-foreground mt-2 text-sm font-medium">Course completion</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="bg-muted h-1 flex-1 rounded-full">
                <div className="h-full w-[82%] rounded-full bg-violet-400" />
              </div>
              <span className="text-muted-foreground text-xs">82%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
