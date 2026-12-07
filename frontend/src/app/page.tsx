import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContributorsSection } from "@/components/ContributorsSection";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ArchitectureSection />
        <CapabilitiesSection />
        <ContributorsSection />
      </main>
      <Separator />
      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground">
        <span>
          © 2026 VIT Bhopal AI Innovators Hub · AuditMind (MIT License)
        </span>
        <div className="flex items-center gap-5">
          <a href="#architecture" className="hover:text-foreground">
            Architecture
          </a>
          <a href="#capabilities" className="hover:text-foreground">
            Capabilities
          </a>
          <a href="#contributors" className="hover:text-foreground">
            Contributors
          </a>
          <a
            href="https://github.com/VIT-Bhopal-AI-Innovators-Hub/AuditMind"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
