"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface GlassPillProps {
  children: ReactNode;
  className?: string;
}

/**
 * ReactDrops-inspired liquid glass pill with GSAP specular highlight tracking.
 */
export function GlassPill({ children, className }: GlassPillProps) {
  const pillRef = useRef<HTMLSpanElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const pill = pillRef.current;
      const sheen = sheenRef.current;
      if (!pill || !sheen) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) return;

      const onMove = (e: PointerEvent) => {
        const rect = pill.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        gsap.to(sheen, {
          x: x - 36,
          y: y - 36,
          opacity: 0.35,
          duration: 0.25,
          ease: "power2.out",
        });
      };

      const onLeave = () => {
        gsap.to(sheen, { opacity: 0, duration: 0.3, ease: "power2.out" });
      };

      pill.addEventListener("pointermove", onMove);
      pill.addEventListener("pointerleave", onLeave);
      return () => {
        pill.removeEventListener("pointermove", onMove);
        pill.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: pillRef },
  );

  return (
    <span
      ref={pillRef}
      className={cn(
        "relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-foreground backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
        className,
      )}
    >
      <span
        ref={sheenRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-[72px] w-[72px] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.65) 0%, transparent 70%)",
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </span>
  );
}
