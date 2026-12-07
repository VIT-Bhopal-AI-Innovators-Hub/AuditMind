"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, GitBranch } from "lucide-react";
import DotGrid from "@/components/DotGrid";
import HoldButton from "@/components/HoldButton";
import { ScoringAppFrame } from "@/components/ScoringAppFrame";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) return;

      gsap.from("[data-hero-enter]", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: containerRef },
  );

  const scrollToArchitecture = () => {
    document
      .getElementById("architecture")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const openRepository = () => {
    window.open(
      "https://github.com/VIT-Bhopal-AI-Innovators-Hub/AuditMind",
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      ref={containerRef}
      className="relative isolate flex min-h-svh items-center overflow-hidden border-b border-border pt-16"
    >
      {/* Background: ReactBits GSAP DotGrid canvas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-45"
      >
        <DotGrid
          dotSize={3}
          gap={26}
          baseColor="#354848"
          activeColor="#c38c50"
          proximity={110}
          shockRadius={180}
          shockStrength={3}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <p
            data-hero-enter
            className="text-sm font-medium text-muted-foreground"
          >
            VIT Bhopal AI Innovators Hub
          </p>

          <h1
            data-hero-enter
            className="type-display text-4xl font-medium text-foreground sm:text-5xl lg:text-[3.35rem]"
          >
            Explainable Cross-Sell Intelligence for Banking
          </h1>

          <p
            data-hero-enter
            className="type-body max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            AuditMind ranks credit card, term deposit, and personal loan
            opportunities for Relationship Managers—combining eligibility rules,
            CatBoost scoring, and SHAP reason-code pitches.
          </p>

          <div
            data-hero-enter
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <HoldButton
              size="sm"
              radius={12}
              backgroundColor="var(--secondary)"
              fillColor="var(--primary)"
              textColor="var(--foreground)"
              fillTextColor="var(--primary-foreground)"
              doneLabel="Scrolling..."
              holdTime={550}
              icon={<ArrowRight className="h-4 w-4" strokeWidth={1.5} />}
              onHold={scrollToArchitecture}
            >
              Hold: Explore architecture
            </HoldButton>

            <HoldButton
              size="sm"
              radius={12}
              backgroundColor="var(--card)"
              fillColor="var(--foreground)"
              textColor="var(--muted-foreground)"
              fillTextColor="var(--background)"
              doneLabel="Opening..."
              holdTime={550}
              icon={<GitBranch className="h-4 w-4" strokeWidth={1.5} />}
              onHold={openRepository}
            >
              Hold: View repository
            </HoldButton>
          </div>
        </div>

        <div data-hero-enter className="lg:col-span-6">
          <ScoringAppFrame />
        </div>
      </div>
    </section>
  );
}
