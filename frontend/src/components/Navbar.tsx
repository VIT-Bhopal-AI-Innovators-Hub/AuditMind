"use client";

import PillNav, { type PillNavItem } from "@/components/PillNav";

function AuditMindMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-label="AuditMind"
      className="text-foreground"
    >
      <rect
        x="2"
        y="2"
        width="14"
        height="14"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.5 11.5L8 7.5L10.2 9.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const NAV_ITEMS: PillNavItem[] = [
  { label: "Architecture", href: "#architecture" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contributors", href: "#contributors" },
  {
    label: "GitHub",
    href: "https://github.com/VIT-Bhopal-AI-Innovators-Hub/AuditMind",
  },
];

export function Navbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-6">
      <div className="pointer-events-auto">
        <PillNav
          logo={<AuditMindMark />}
          logoHref="/"
          items={NAV_ITEMS}
          defaultActiveIndex={0}
          layout="joined"
          theme="dark"
          surface="glass"
          hoverEffect="fill"
          indicator="dot"
          highlightColor="var(--primary)"
          highlightTextColor="var(--primary-foreground)"
          barColor="rgba(28, 40, 48, 0.82)"
        />
      </div>
    </header>
  );
}
