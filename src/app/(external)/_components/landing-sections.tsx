import Link from "next/link";

import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Bot,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Library,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { LandingReveal } from "./landing-reveal";

const capabilities = [
  {
    icon: Building2,
    title: "School Management",
    text: "Coordinate students, staff, classes and everyday institutional operations from one connected environment.",
  },
  {
    icon: BookOpenCheck,
    title: "Academic Management",
    text: "Organize academic records, subjects, timetables and institutional workflows with clear ownership.",
  },
  {
    icon: Library,
    title: "Learning Management",
    text: "Bring courses, resources, assignments and learning activities into a focused digital experience.",
  },
  {
    icon: Bot,
    title: "AI Examination Generation",
    text: "Generate editable question drafts from selected subjects and topics for educator review and validation.",
  },
  {
    icon: BarChart3,
    title: "Student Performance Analytics",
    text: "Present academic activity and progress in clear views that help teams identify learning needs.",
  },
  {
    icon: ClipboardCheck,
    title: "Educational Administration",
    text: "Simplify routine workflows across the academic lifecycle with structured, role-aware tools.",
  },
];

export function PlatformCapabilities() {
  return (
    <section id="platform" className="border-border border-b px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <LandingReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">Integrated platform</p>
            <h2 className="text-foreground mt-4 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              One ecosystem. Every academic workflow.
            </h2>
            <p className="text-muted-foreground mt-5 text-base leading-7">
              EduNexus connects administration, teaching and learning in an experience designed around the needs of
              educational institutions.
            </p>
          </div>
        </LandingReveal>

        <div className="border-border bg-border mt-12 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <LandingReveal key={item.title}>
                <article className="group bg-card hover:bg-accent h-full p-6 transition-colors duration-300 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="border-border bg-muted text-primary grid size-11 place-items-center rounded-xl border transition-transform duration-300 group-hover:-translate-y-1">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-muted-foreground text-xs tabular-nums">0{index + 1}</span>
                  </div>
                  <h3 className="text-card-foreground mt-8 text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-3 leading-7">{item.text}</p>
                </article>
              </LandingReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AIShowcase() {
  return (
    <section id="ai" className="border-border border-b px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.78fr_1.22fr]">
        <LandingReveal>
          <div>
            <Badge variant="outline" className="border-cyan-300/20 bg-cyan-300/8 text-cyan-200">
              <Sparkles className="mr-1.5 size-3.5" />
              AI-assisted workflows
            </Badge>
            <h2 className="text-foreground mt-6 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              Examinations designed for educator-led review.
            </h2>
            <p className="text-muted-foreground mt-5 leading-7">
              Move from subject and syllabus to a structured question draft. EduNexus keeps the educator in control of
              requirements, review and final preparation.
            </p>
            <ol className="mt-8 flex flex-col gap-3">
              {[
                "Select subject",
                "Specify syllabus or topics",
                "Configure requirements",
                "Generate question drafts",
                "Review and validate",
                "Prepare the examination",
              ].map((step, index) => (
                <li key={step} className="text-foreground flex items-center gap-3 text-sm">
                  <span className="border-border bg-muted text-primary grid size-7 shrink-0 place-items-center rounded-full border text-xs">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </LandingReveal>

        <LandingReveal>
          <div className="border-border bg-card relative overflow-hidden rounded-3xl border p-3 shadow-2xl shadow-black/10 sm:p-5">
            <div className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/60 to-transparent" />
            <div className="grid gap-3 lg:grid-cols-[1fr_240px]">
              <div className="border-border bg-background rounded-2xl border p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-xs">Generated draft</p>
                    <h3 className="text-foreground mt-1 text-base font-semibold">Mathematics · Algebra</h3>
                  </div>
                  <Badge className="bg-emerald-400/10 text-emerald-700 dark:text-emerald-300">Ready for review</Badge>
                </div>
                <div className="mt-5 flex flex-col gap-3">
                  {[
                    "Which expression represents the quadratic formula?",
                    "Solve for x: 2x² + 3x − 2 = 0",
                    "Identify the value of the discriminant.",
                  ].map((question, index) => (
                    <div key={question} className="border-border bg-muted/60 rounded-xl border p-4">
                      <div className="flex gap-3">
                        <span className="text-muted-foreground text-xs">0{index + 1}</span>
                        <p className="text-foreground text-sm leading-6">{question}</p>
                      </div>
                      {index === 0 ? (
                        <div className="text-muted-foreground mt-3 grid grid-cols-2 gap-2 text-xs">
                          <span>A. ax² + bx + c</span>
                          <span>B. b ± √(b² − 4ac)</span>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
              <aside className="border-border bg-background rounded-2xl border p-5">
                <p className="text-muted-foreground text-xs font-medium">Examination setup</p>
                <div className="mt-5 flex flex-col gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Subject</p>
                    <p className="text-foreground mt-1">Mathematics</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Question type</p>
                    <p className="text-foreground mt-1">Multiple choice</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Difficulty</p>
                    <p className="text-foreground mt-1">Intermediate</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Questions</p>
                    <p className="text-foreground mt-1">20 drafts</p>
                  </div>
                </div>
                <div className="mt-5 rounded-xl border border-cyan-300/15 bg-cyan-300/8 p-3">
                  <p className="text-primary flex items-center gap-2 text-xs">
                    <CheckCircle2 className="size-3.5" />
                    Educator validation required
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}

export function SchoolManagementShowcase() {
  return (
    <section className="border-border border-b px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <LandingReveal>
          <div className="grid items-end gap-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">School operations</p>
              <h2 className="text-foreground mt-4 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
                A clearer view of the whole institution.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-xl leading-7 md:justify-self-end">
              Bring school records and academic operations into coordinated views that help administrators and teams
              work with context.
            </p>
          </div>
        </LandingReveal>
        <LandingReveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="border-border bg-card rounded-3xl border px-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-xs">Institution overview</p>
                  <h3 className="text-foreground mt-1 text-xl font-semibold">Academic records</h3>
                </div>
                <Badge variant="outline" className="border-white/10 text-zinc-300">
                  Illustrative
                </Badge>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Students", value: "1,284", icon: UsersRound },
                  { label: "Educators", value: "96", icon: GraduationCap },
                  { label: "Classes", value: "48", icon: Building2 },
                  { label: "Subjects", value: "72", icon: BookOpenCheck },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div key={metric.label} className="border-border bg-background rounded-2xl border p-4">
                      <Icon className="size-4 text-violet-300" />
                      <p className="text-foreground mt-4 text-2xl font-semibold">{metric.value}</p>
                      <p className="text-muted-foreground mt-1 text-xs">{metric.label}</p>
                    </div>
                  );
                })}
              </div>
              <div className="border-border bg-background mt-4 h-48 rounded-2xl border p-5">
                <div
                  role="img"
                  className="flex h-full items-end gap-3"
                  aria-label="Illustrative administrative activity chart"
                >
                  {[42, 58, 52, 74, 68, 88, 62, 78, 92, 70, 84, 96].map((height, _index) => (
                    <span
                      key={height}
                      className="flex-1 rounded-t-md bg-violet-400/45"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <article className="border-border bg-card rounded-3xl border p-6">
                <p className="text-muted-foreground text-xs">Student management</p>
                <h3 className="text-foreground mt-2 text-lg font-semibold">Student directory</h3>
                <div className="mt-5 flex flex-col gap-2">
                  {["Amara Okafor", "Daniel Mensah", "Sophia Adeyemi"].map((name, index) => (
                    <div
                      key={name}
                      className="border-border bg-background flex items-center gap-3 rounded-xl border p-3"
                    >
                      <span className="grid size-8 place-items-center rounded-full bg-blue-400/10 text-xs text-blue-300">
                        {name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </span>
                      <span className="text-foreground flex-1 text-sm">{name}</span>
                      <span className="text-muted-foreground text-xs">Class {index + 7}</span>
                    </div>
                  ))}
                </div>
              </article>
              <article className="border-border bg-card rounded-3xl border p-6">
                <p className="text-muted-foreground text-xs">Academic records</p>
                <h3 className="text-foreground mt-2 text-lg font-semibold">Assessment summary</h3>
                <div className="mt-5 flex items-center gap-4">
                  <div className="border-primary/70 border-r-border text-foreground grid size-20 place-items-center rounded-full border-[7px] text-lg font-semibold">
                    84%
                  </div>
                  <div>
                    <p className="text-foreground text-sm">Completion</p>
                    <p className="text-muted-foreground mt-1 text-xs">Across recent assessments</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}

export function LMSShowcase() {
  return (
    <section className="border-b border-white/8 px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <LandingReveal>
          <div className="border-border bg-card overflow-hidden rounded-3xl border p-4 sm:p-6">
            <div className="border-border flex items-center justify-between border-b pb-4">
              <div>
                <p className="text-muted-foreground text-xs">My courses</p>
                <h3 className="text-foreground mt-1 text-lg font-semibold">Learning workspace</h3>
              </div>
              <div className="bg-accent text-primary grid size-9 place-items-center rounded-full text-xs">OA</div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  name: "Advanced Mathematics",
                  progress: "72%",
                  color: "bg-cyan-400",
                },
                {
                  name: "Modern Literature",
                  progress: "58%",
                  color: "bg-violet-400",
                },
                {
                  name: "Environmental Science",
                  progress: "84%",
                  color: "bg-blue-400",
                },
                {
                  name: "Digital Technology",
                  progress: "66%",
                  color: "bg-emerald-400",
                },
              ].map((course) => (
                <div key={course.name} className="border-border bg-background rounded-2xl border p-4">
                  <div className="flex items-start justify-between">
                    <span className={`size-2.5 rounded-full ${course.color}`} />
                    <span className="text-muted-foreground text-xs">{course.progress}</span>
                  </div>
                  <p className="text-foreground mt-6 text-sm font-medium">{course.name}</p>
                  <div className="bg-muted mt-3 h-1 rounded-full">
                    <div className={`h-full w-[72%] rounded-full ${course.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </LandingReveal>
        <LandingReveal>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-300 uppercase">Learning management</p>
            <h2 className="text-foreground mt-4 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              Make learning structured and engaging.
            </h2>
            <p className="text-muted-foreground mt-5 leading-7">
              Keep resources, assignments and course progress organized in one learning experience for students and
              educators.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Digital learning resources", "Course organization", "Assignment activity", "Learning progress"].map(
                (item) => (
                  <div
                    key={item}
                    className="border-border bg-muted/60 text-foreground flex items-center gap-3 rounded-xl border p-4 text-sm"
                  >
                    <CheckCircle2 className="size-4 text-cyan-300" />
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      title: "Set up your institution",
      text: "Define the academic structure, organizational roles and institutional setup.",
    },
    {
      title: "Organize the academic environment",
      text: "Create classes, subjects, records and learning resources around your workflows.",
    },
    {
      title: "Empower educators and students",
      text: "Give teams clear tools for instruction, progress review and academic activity.",
    },
    {
      title: "Use AI where it adds value",
      text: "Generate and review examination drafts while keeping human validation central.",
    },
  ];
  return (
    <section id="how-it-works" className="border-border border-b px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <LandingReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">How EduNexus works</p>
            <h2 className="text-foreground mt-4 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              From setup to smarter academic workflows.
            </h2>
          </div>
        </LandingReveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <LandingReveal key={step.title}>
              <article className="border-border bg-card relative h-full rounded-2xl border p-6">
                <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                {index < 3 ? (
                  <ArrowRight className="text-muted-foreground absolute top-7 right-6 hidden size-4 lg:block" />
                ) : null}
                <h3 className="text-foreground mt-10 text-lg font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-3 leading-7">{step.text}</p>
              </article>
            </LandingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="px-5 py-24 lg:px-8 lg:py-32">
      <LandingReveal>
        <div className="border-border via-card relative mx-auto max-w-7xl overflow-hidden rounded-3xl border bg-linear-to-br from-blue-500/10 to-violet-500/10 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute inset-x-1/4 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/80 to-transparent" />
          <h2 className="text-foreground mx-auto max-w-3xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Education deserves a smarter foundation.
          </h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-2xl text-base leading-7">
            Bring your academic operations, teaching and learning experiences together with EduNexus.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6">
              <Link href="/auth/v2/register" prefetch={false}>
                Get started <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      </LandingReveal>
    </section>
  );
}

const faqs = [
  {
    question: "What is EduNexus?",
    answer:
      "EduNexus is an education technology platform being developed for school administration, academic management, learning management and AI-assisted educational workflows.",
  },
  {
    question: "Who can use EduNexus?",
    answer:
      "EduNexus is designed for institutions, administrators, educators and students, with experiences that can reflect their respective responsibilities.",
  },
  {
    question: "Does EduNexus support AI-generated examinations?",
    answer:
      "EduNexus includes an illustrative AI examination workflow for creating editable question drafts. Educators remain responsible for review and final validation.",
  },
  {
    question: "Does it support school administration?",
    answer:
      "The platform is designed to bring student management, academic records, classes, subjects and administrative analytics into coordinated workflows.",
  },
  {
    question: "Does it include a learning management system?",
    answer:
      "The product vision includes digital learning resources, course organization, assignments and student learning progress.",
  },
  {
    question: "How can an institution get started?",
    answer:
      "EduNexus is in active development. This repository provides the frontend prototype; account setup and institution onboarding depend on planned backend integration.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="border-border border-t px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <LandingReveal>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">FAQ</p>
            <h2 className="text-foreground mt-4 text-4xl font-semibold tracking-tight">Questions about EduNexus.</h2>
          </div>
        </LandingReveal>
        <LandingReveal>
          <Accordion type="single" collapsible className="rounded-2xl border border-white/9 px-5">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-border">
                <AccordionTrigger className="text-foreground hover:text-primary py-5 text-base hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-7">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </LandingReveal>
      </div>
    </section>
  );
}
