"use client";

import { useEffect, useRef, useState } from "react";

import dynamic from "next/dynamic";

const AIOrbScene = dynamic(() => import("./ai-orb-scene").then((module) => module.AIOrbScene), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="relative size-52 rounded-full border border-cyan-300/20 sm:size-64">
        <div className="absolute inset-5 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-indigo-400/35" />
        <div className="absolute inset-10 rounded-full border border-cyan-300/25 bg-indigo-500/10 shadow-[0_0_90px_16px] shadow-cyan-400/15" />
        <div className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_24px_8px] shadow-cyan-300/35" />
      </div>
    </div>
  );
}

export function HeroSceneLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const webgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    setSupported(webgl);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduceMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);

    const element = containerRef.current;
    if (!element) return () => motionQuery.removeEventListener("change", updateMotion);

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "100px",
      threshold: 0.05,
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      className="relative aspect-square w-full max-w-140"
      aria-label="EduNexus AI intelligence visual"
    >
      {supported !== true ? <SceneFallback /> : <AIOrbScene active={active} reduceMotion={reduceMotion} />}
    </div>
  );
}
