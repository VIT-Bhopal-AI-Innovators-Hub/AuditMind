"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Stage {
  id: string;
  step: string;
  title: string;
  module: string;
  summary: string;
  inputs: string[];
  outputs: string[];
}

const STAGES: Stage[] = [
  {
    id: "features",
    step: "01",
    title: "Rules & Features",
    module: "ml/feature_engineering",
    summary:
      "Applies deterministic banking eligibility rules and computes debit category shares, monthly spend, and 30-day spend trends.",
    inputs: ["customers", "transactions", "existing_products"],
    outputs: ["eligible_products", "spend_trend", "category_shares"],
  },
  {
    id: "scoring",
    step: "02",
    title: "CatBoost + SHAP",
    module: "ml/models",
    summary:
      "Ranks eligible banking products (Credit Card, Term Deposit, Personal Loan) and extracts top SHAP reason codes per recommendation.",
    inputs: ["eligible_products", "customer_features"],
    outputs: ["credit_card", "term_deposit", "personal_loan"],
  },
  {
    id: "explain",
    step: "03",
    title: "Pitch Guardrail",
    module: "llm/ & backend/",
    summary:
      "Generates RM explanations strictly from verified reason codes via Groq, local Hugging Face, or templates—never raw customer PII.",
    inputs: ["reason_codes", "product"],
    outputs: ["explanation", "rm_pitch", "feedback_loop"],
  },
];

export function ScoringAppFrame() {
  const [activeId, setActiveId] = useState<string>("features");
  const panelRef = useRef<HTMLDivElement>(null);

  const active = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (panelRef.current && !reduced) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0.45, y: 6 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
        );
      }
    },
    { dependencies: [activeId] },
  );

  return (
    <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
      {/* Window bar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            AuditMind · Hybrid Recommendation Pipeline
          </span>
        </div>
        <Badge variant="outline" className="font-mono text-[11px]">
          MIT · Open Source
        </Badge>
      </div>

      <div className="p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            How AuditMind Works
          </p>
          <p className="text-xs text-muted-foreground">
            Select a stage to inspect how rules, ML scoring, and explainable
            pitches connect across the repository.
          </p>
        </div>

        {/* Stage selector */}
        <div
          role="tablist"
          aria-label="AuditMind pipeline stages"
          className="grid grid-cols-3 gap-3"
        >
          {STAGES.map((stage) => {
            const isSelected = stage.id === active.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(stage.id)}
                className={cn(
                  "tactile-press rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary",
                  isSelected
                    ? "border-primary/60 bg-accent text-foreground"
                    : "border-border bg-background/40 text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="font-mono text-[11px] text-primary">
                  {stage.step}
                </span>
                <p className="mt-0.5 truncate text-xs font-medium text-foreground">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Stage details */}
        <div
          ref={panelRef}
          className="rounded-xl border border-border bg-background/60 p-4 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-foreground">
              {active.title}
            </span>
            <span className="font-mono text-xs text-primary">
              {active.module}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {active.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-lg border border-border bg-card p-3 space-y-2">
              <span className="text-[11px] font-medium text-muted-foreground">
                Inputs
              </span>
              <div className="flex flex-wrap gap-1.5">
                {active.inputs.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="font-mono text-[11px]"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-3 space-y-2">
              <span className="text-[11px] font-medium text-muted-foreground">
                Outputs
              </span>
              <div className="flex flex-wrap gap-1.5">
                {active.outputs.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="font-mono text-[11px]"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
