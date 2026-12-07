"use client";

import { useState } from "react";
import { BrainCircuit, Scale, ShieldCheck, Activity } from "lucide-react";
import CountUp from "@/components/CountUp";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";

const REASON_CODES = [
  {
    code: "high_travel_spend",
    product: "credit_card",
    source: "ml/feature_engineering",
  },
  {
    code: "no_existing_credit_card",
    product: "credit_card",
    source: "ml/rules",
  },
  {
    code: "cash_balance",
    product: "term_deposit",
    source: "ml/feature_engineering",
  },
];

const PROVIDERS = [
  { name: "Groq", role: "Primary cloud LLM (httpx)" },
  { name: "Hugging Face", role: "Local model fallback" },
  { name: "Template", role: "Deterministic guarantee" },
];

function ReasonCodeDiagram() {
  const [activeCode, setActiveCode] = useState(REASON_CODES[0].code);
  const current =
    REASON_CODES.find((item) => item.code === activeCode) ?? REASON_CODES[0];

  return (
    <div className="w-full rounded-xl border border-border bg-background/70 p-4 font-mono text-xs space-y-3">
      <div className="flex items-center justify-between text-muted-foreground">
        <span>Shared reason-code vocabulary</span>
        <span className="text-primary">{current.product}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {REASON_CODES.map((item) => {
          const active = item.code === current.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setActiveCode(item.code)}
              aria-pressed={active}
              className={cn(
                "tactile-press rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors cursor-pointer",
                active
                  ? "border-primary/60 bg-accent text-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {item.code}
            </button>
          );
        })}
      </div>
      <p className="text-[11px] text-muted-foreground">
        Emitted by <span className="text-foreground">{current.source}</span>
      </p>
    </div>
  );
}

function GuardrailVisual() {
  const [selected, setSelected] = useState(PROVIDERS[0].name);
  const current =
    PROVIDERS.find((p) => p.name === selected) ?? PROVIDERS[0];

  return (
    <div className="w-full rounded-xl border border-border bg-background/70 p-4 text-xs space-y-3">
      <div className="flex items-center justify-between font-mono text-muted-foreground">
        <span>Provider fallback chain</span>
        <span className="text-primary">reason-codes only</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
        {PROVIDERS.map((provider, idx) => {
          const active = provider.name === current.name;
          return (
            <div key={provider.name} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelected(provider.name)}
                aria-pressed={active}
                className={cn(
                  "tactile-press rounded-lg border px-2.5 py-1 transition-colors cursor-pointer",
                  active
                    ? "border-primary/60 bg-accent text-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {provider.name}
              </button>
              {idx < PROVIDERS.length - 1 && (
                <span className="text-muted-foreground" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>
      <p className="font-mono text-[11px] text-muted-foreground">
        {current.role}
      </p>
    </div>
  );
}

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl px-6 py-24 border-t border-border scroll-mt-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="type-heading text-3xl font-semibold text-foreground sm:text-4xl">
            Built for Compliance and Speed
          </h2>
          <p className="type-body text-base text-muted-foreground">
            Every recommendation carries deterministic eligibility checks, SHAP
            attribution, and zero-hallucination pitch generation.
          </p>
        </div>

        <div className="flex items-center gap-8 tabular-nums">
          <div>
            <p className="text-2xl font-semibold text-foreground">
              <CountUp to={3} duration={1.4} />
            </p>
            <p className="text-xs text-muted-foreground">Banking products</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-foreground">
              <CountUp to={52} duration={1.6} />
            </p>
            <p className="text-xs text-muted-foreground">Open issues</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <BentoGrid columns={3} animateOnView={false}>
          <BentoCard
            colSpan={2}
            icon={<BrainCircuit />}
            title="SHAP Reason-Code Attribution"
            description="CatBoost propensity scores are decomposed into auditable reason codes so Relationship Managers and compliance teams know why a product ranked first."
            visual={<ReasonCodeDiagram />}
          />
          <BentoCard
            colSpan={1}
            icon={<Scale />}
            title="Deterministic Eligibility"
            description="Hard banking rules filter ineligible customers before ML scoring runs—ensuring zero policy violations."
          />
          <BentoCard
            colSpan={1}
            icon={<Activity />}
            title="Customer-Level Splits"
            description="Leakage-free feature engineering across debit spend, category shares, and 30-day spend trends."
          />
          <BentoCard
            colSpan={2}
            icon={<ShieldCheck />}
            title="Reason-Code-Only LLM Guardrail"
            description="Explanations and pitches are generated strictly from verified reason codes with automatic fallback from Groq to local Hugging Face or templates."
            visual={<GuardrailVisual />}
          />
        </BentoGrid>
      </div>
    </section>
  );
}
