"use client";

import type { MouseEvent } from "react";
import { useEffect, useState } from "react";

import Link from "next/link";

import { GraduationCap, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/button";

import { LandingPreferences } from "./landing-preferences";

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#ai" },
  { label: "AI Capabilities", href: "#ai" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.slice(1);
    const section = document.getElementById(id);
    if (!section) return;

    event.preventDefault();
    setOpen(false);
    section.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-border bg-background/85 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link className="text-foreground flex items-center gap-2.5" href="/" aria-label="EduNexus home">
          <span className="relative grid size-8 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-300/10">
            <GraduationCap className="size-4 text-cyan-300" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight">EduNexus</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              className="text-muted-foreground hover:text-foreground focus-visible:text-foreground text-sm transition-colors"
              href={item.href}
              onClick={(event) => scrollToSection(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <LandingPreferences />
          <Button asChild variant="ghost" className="text-zinc-300 hover:text-white">
            <Link href="/auth/v2/login" prefetch={false}>
              Sign in
            </Link>
          </Button>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/auth/v2/register" prefetch={false}>
              Get started
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <LandingPreferences />
          <Button
            className="text-foreground"
            size="icon"
            variant="ghost"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {open ? (
        <motion.div
          id="mobile-navigation"
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-border bg-background border-t px-5 py-5 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                className="text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg px-3 py-3 text-sm"
                href={item.href}
                onClick={(event) => scrollToSection(event, item.href)}
              >
                {item.label}
              </a>
            ))}
            <div className="border-border mt-3 grid grid-cols-2 gap-2 border-t pt-4">
              <Button asChild variant="outline" className="border-border bg-card text-card-foreground">
                <Link href="/auth/v2/login" prefetch={false}>
                  Sign in
                </Link>
              </Button>
              <Button asChild className="bg-primary text-primary-foreground">
                <Link href="/auth/v2/register" prefetch={false}>
                  Get started
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
