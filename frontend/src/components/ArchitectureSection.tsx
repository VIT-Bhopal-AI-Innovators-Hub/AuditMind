"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Cpu, Database, LayoutDashboard, Sparkles } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";

const NODES = [
  {
    step: "01",
    title: "Next.js Dashboard",
    stack: "TypeScript · Tailwind",
    detail: "Customer lookup, ranked cards, pitch panel, and RM outcome capture.",
    icon: LayoutDashboard,
  },
  {
    step: "02",
    title: "Spring Boot API",
    stack: "Java 21 · PostgreSQL",
    detail: "Owns /api/v1 public contracts, Flyway persistence, and timeouts.",
    icon: Database,
  },
  {
    step: "03",
    title: "FastAPI ML Engine",
    stack: "CatBoost · SHAP · pandas",
    detail: "Computes features, enforces eligibility rules, and ranks products.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Explanation Layer",
    stack: "Groq · Hugging Face · Templates",
    detail: "Translates reason codes into compliant RM pitches with fallback.",
    icon: Sparkles,
  },
];

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState<string>("01");

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) return;

      gsap.to("[data-pulse-dot]", {
        xPercent: 280,
        opacity: 0,
        duration: 2.6,
        stagger: 0.4,
        repeat: -1,
        ease: "power1.inOut",
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="mx-auto max-w-6xl px-6 py-24 scroll-mt-20"
    >
      <div className="max-w-2xl space-y-3">
        <h2 className="type-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Four-Stage Scoring &amp; Explanation Pipeline
        </h2>
        <p className="type-body text-base text-muted-foreground">
          Strict separation between the public banking API and stateless ML
          scoring keeps every prediction reproducible and auditable.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {NODES.map(({ step, title, stack, detail, icon: Icon }, idx) => {
          const isSelected = activeStep === step;
          return (
            <button
              key={step}
              type="button"
              onClick={() => setActiveStep(step)}
              aria-pressed={isSelected}
              className="group h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-2xl cursor-pointer"
            >
              <SpotlightCard
                spotlightColor="rgba(195, 140, 80, 0.24)"
                className={cn(
                  "tactile-press flex h-full flex-col !rounded-2xl !bg-card !p-5 transition-all duration-200 group-hover:-translate-y-1",
                  isSelected
                    ? "!border-primary/70 ring-1 ring-primary/40"
                    : "!border-border group-hover:!border-primary/40",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-xl border transition-colors duration-200",
                      isSelected
                        ? "border-primary/50 bg-accent text-primary"
                        : "border-border bg-muted text-primary group-hover:border-primary/40",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {step}
                  </span>
                </div>

                <h3 className="mt-4 type-heading text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-1 font-mono text-xs text-primary">{stack}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {detail}
                </p>

                {idx < NODES.length - 1 && (
                  <div
                    aria-hidden
                    className="mt-auto hidden lg:flex items-center gap-1 overflow-hidden pt-5"
                  >
                    <div className="relative h-px w-full bg-border">
                      <span
                        data-pulse-dot
                        className="absolute -top-0.5 left-0 h-1.5 w-4 rounded-full bg-primary"
                      />
                    </div>
                  </div>
                )}
              </SpotlightCard>
            </button>
          );
        })}
      </div>
    </section>
  );
}
