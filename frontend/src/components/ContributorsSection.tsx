"use client";

import { ArrowUpRight, GitBranch } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface Contributor {
  name: string;
  handle: string;
  role: string;
  initials: string;
  avatarUrl: string;
}

const CONTRIBUTORS: Contributor[] = [
  {
    name: "manv",
    handle: "vmanvs",
    role: "Maintainer & Issue Author",
    initials: "VM",
    avatarUrl: "https://avatars.githubusercontent.com/u/143290598?v=4",
  },
  {
    name: "Bindupautra Jyotibrat",
    handle: "Jyotibrat",
    role: "Core Contributor",
    initials: "BJ",
    avatarUrl: "https://avatars.githubusercontent.com/u/170741810?v=4",
  },
  {
    name: "Prem Kolte",
    handle: "Premkolte",
    role: "Core Contributor",
    initials: "PK",
    avatarUrl: "https://avatars.githubusercontent.com/u/100456448?v=4",
  },
];

export function ContributorsSection() {
  return (
    <section
      id="contributors"
      className="mx-auto max-w-6xl px-6 py-24 border-t border-border scroll-mt-20"
    >
      <div className="flex flex-col gap-2">
        <h2 className="type-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Meet the Contributors
        </h2>
        <p className="max-w-lg type-body text-base text-muted-foreground">
          Built by members of the VIT Bhopal AI Innovators Hub.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {CONTRIBUTORS.map((member) => (
          <SpotlightCard
            key={member.handle}
            spotlightColor="rgba(195, 140, 80, 0.2)"
            className="!rounded-2xl !border-border !bg-card !p-5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3.5">
              <Avatar className="size-12 rounded-xl border border-border">
                <AvatarImage
                  src={member.avatarUrl}
                  alt={`${member.name} (@${member.handle})`}
                />
                <AvatarFallback className="rounded-xl bg-accent text-xs font-semibold text-primary">
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 space-y-0.5">
                <h3 className="truncate text-sm font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="truncate font-mono text-xs text-primary">
                  @{member.handle}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {member.role}
                </p>
              </div>
              <a
                href={`https://github.com/${member.handle}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} (@${member.handle}) on GitHub`}
                className="tactile-press inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">
            Want to contribute to AuditMind?
          </p>
          <p className="text-sm text-muted-foreground">
            Explore 52 open issues across Backend, Frontend, ML, and Infra.
          </p>
        </div>
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <a
              href="https://github.com/VIT-Bhopal-AI-Innovators-Hub/AuditMind/issues"
              target="_blank"
              rel="noreferrer"
            />
          }
          className="tactile-press cursor-pointer rounded-xl"
        >
          <GitBranch className="h-4 w-4" aria-hidden="true" />
          <span>Browse Open Issues</span>
        </Button>
      </div>
    </section>
  );
}
