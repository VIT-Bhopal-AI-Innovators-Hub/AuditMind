"use client";

import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_OUT_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeHover(callback: () => void) {
  const mq = window.matchMedia(HOVER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function useHoverCapable() {
  return useSyncExternalStore(
    subscribeHover,
    () => window.matchMedia(HOVER_QUERY).matches,
    () => false,
  );
}

interface PointerCoords {
  x: number;
  y: number;
}

const BentoPointerContext = createContext<PointerCoords | null>(null);

export type BentoSpan = 1 | 2 | 3 | 4;

export interface BentoGridProps {
  children: ReactNode;
  columns?: 2 | 3 | 4;
  animateOnView?: boolean;
  className?: string;
}

const GRID_COLS: Record<2 | 3 | 4, string> = {
  2: "@lg:grid-cols-2",
  3: "@lg:grid-cols-3",
  4: "@lg:grid-cols-4",
};
const COL_SPAN: Record<BentoSpan, string> = {
  1: "",
  2: "@lg:col-span-2",
  3: "@lg:col-span-3",
  4: "@lg:col-span-4",
};
const ROW_SPAN: Record<BentoSpan, string> = {
  1: "",
  2: "@lg:row-span-2",
  3: "@lg:row-span-3",
  4: "@lg:row-span-4",
};

const STAGGER = 0.06;

export function BentoGrid({
  children,
  columns = 3,
  animateOnView = true,
  className,
}: BentoGridProps) {
  const [pointer, setPointer] = useState<PointerCoords | null>(null);

  return (
    <BentoPointerContext.Provider value={pointer}>
      <div
        className={cn("@container w-full", className)}
        onPointerMove={(e) => setPointer({ x: e.clientX, y: e.clientY })}
        onPointerLeave={() => setPointer(null)}
      >
        <motion.div
          initial={animateOnView ? "hidden" : false}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: STAGGER } } }}
          className={cn(
            "grid grid-cols-1 auto-rows-[minmax(9rem,auto)] gap-3",
            GRID_COLS[columns],
          )}
        >
          {children}
        </motion.div>
      </div>
    </BentoPointerContext.Provider>
  );
}

export interface BentoCardProps {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  visual?: ReactNode;
  href?: string;
  onClick?: () => void;
  cta?: ReactNode;
  colSpan?: BentoSpan;
  rowSpan?: BentoSpan;
  spotlightColor?: string;
  className?: string;
}

const SPOT_SIZE = 280;
const SPOT_RADIUS = SPOT_SIZE / 2;

export function BentoCard({
  title,
  description,
  icon,
  visual,
  href,
  onClick,
  cta = "Learn more",
  colSpan = 1,
  rowSpan = 1,
  spotlightColor = "var(--primary)",
  className,
}: BentoCardProps) {
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();
  const spotlight = canHover;
  const lift = canHover && !reduce;
  const cardRef = useRef<HTMLElement>(null);
  const pointer = useContext(BentoPointerContext);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-SPOT_SIZE);
  const y = useMotionValue(-SPOT_SIZE);

  useEffect(() => {
    if (!spotlight || !pointer || !cardRef.current) {
      setActive(false);
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const clampedX = Math.max(rect.left, Math.min(pointer.x, rect.right));
    const clampedY = Math.max(rect.top, Math.min(pointer.y, rect.bottom));
    const dist = Math.hypot(pointer.x - clampedX, pointer.y - clampedY);

    if (dist <= SPOT_RADIUS) {
      x.set(pointer.x - rect.left - SPOT_RADIUS);
      y.set(pointer.y - rect.top - SPOT_RADIUS);
      setActive(true);
    } else {
      setActive(false);
    }
  }, [pointer, spotlight, x, y]);

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: EASE_OUT },
    },
  };

  const interactive = Boolean(href || onClick);
  const ctaClass =
    "mt-3 inline-flex w-fit items-center gap-1 rounded-md text-sm font-medium text-foreground outline-none after:absolute after:inset-0 after:z-30 after:rounded-[inherit] after:content-[''] focus-visible:ring-2 focus-visible:ring-primary";
  const ctaInner = (
    <>
      {cta}
      <ArrowRight
        aria-hidden
        className={cn(
          "size-3.5 transition-transform duration-200",
          !reduce &&
            "group-hover/bento:translate-x-0.5 group-focus-within/bento:translate-x-0.5",
        )}
        style={{ transitionTimingFunction: EASE_OUT_CSS }}
      />
    </>
  );

  const spot = (opacityClass: string) => (
    <motion.span
      aria-hidden
      style={{
        x,
        y,
        width: SPOT_SIZE,
        height: SPOT_SIZE,
        background: `radial-gradient(circle closest-side, ${spotlightColor}, transparent)`,
      }}
      className={cn(
        "pointer-events-none absolute left-0 top-0 rounded-full",
        opacityClass,
      )}
    />
  );

  return (
    <motion.article
      ref={cardRef}
      variants={item}
      className={cn(
        "group/bento relative isolate flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 text-card-foreground transition-transform duration-200 hover:-translate-y-0.5",
        interactive && "cursor-pointer",
        COL_SPAN[colSpan],
        ROW_SPAN[rowSpan],
        className,
      )}
    >
      {spotlight ? (
        <>
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 -z-10 overflow-hidden transition-opacity duration-300",
              active ? "opacity-[0.08]" : "opacity-0",
            )}
          >
            {spot("")}
          </span>
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit] p-px transition-opacity duration-300 [mask-composite:exclude] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)]",
              active ? "opacity-100" : "opacity-0",
            )}
          >
            {spot("opacity-85")}
          </span>
        </>
      ) : null}

      {visual ? (
        <div
          aria-hidden
          className={cn(
            "relative mb-4 flex min-h-0 flex-1 items-center justify-center transition-transform duration-500",
            lift &&
              "group-hover/bento:-translate-y-1 group-hover/bento:scale-[1.02]",
          )}
          style={{ transitionTimingFunction: EASE_OUT_CSS }}
        >
          {visual}
        </div>
      ) : null}

      <div className={cn("flex flex-col", !visual && "mt-auto")}>
        <div className="flex items-center gap-2.5">
          {icon ? (
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground [&_svg]:size-4">
              {icon}
            </span>
          ) : null}
          <h3 className="type-heading text-base font-semibold leading-snug">
            {title}
          </h3>
        </div>
        {description ? (
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
        {href ? (
          <a href={href} className={ctaClass}>
            {ctaInner}
          </a>
        ) : onClick ? (
          <button type="button" onClick={onClick} className={ctaClass}>
            {ctaInner}
          </button>
        ) : null}
      </div>
    </motion.article>
  );
}

export default BentoGrid;
