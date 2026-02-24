import { Container } from "@/components/layout/Container";
import { HeroSection } from "@/components/home/HeroSection";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const principles = [
  {
    title: "Simplicity",
    description:
      "Arch defines simplicity as without unnecessary additions or modifications. Ship software as the developer intended with minimal distribution-specific changes.",
  },
  {
    title: "Modernity",
    description:
      "Rolling release model. Always ship the latest stable versions. No waiting months for package updates or point releases.",
  },
  {
    title: "User Centrality",
    description:
      "Intended to fill the needs of those contributing to it, rather than trying to appeal to as many users as possible. Targeted at the proficient Linux user.",
  },
  {
    title: "Versatility",
    description:
      "A general-purpose distribution. On install, only a command-line environment is provided. Users configure the system to their own needs.",
  },
];

const stats = [
  { value: "14,000+", label: "Packages" },
  { value: "2002", label: "Founded" },
  { value: "Rolling", label: "Release Model" },
  { value: "x86-64", label: "Architecture" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="border-t border-border">
        <Container className="py-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-border">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-8 border-r border-b border-border last:border-r-0 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r [&:nth-child(4)]:border-r-0 [&:nth-child(3)]:border-b-0 [&:nth-child(4)]:border-b-0 md:[&:nth-child(1)]:border-b-0 md:[&:nth-child(2)]:border-b-0"
              >
                <p className="text-3xl md:text-4xl font-bold tracking-heading mb-2">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-upper text-text-dim">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-24">
          <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
            Philosophy
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-heading leading-tight mb-16 max-w-2xl">
            The Arch Way
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className={`p-10 border-border ${
                  i < 2 ? "border-b" : ""
                } ${i % 2 === 0 ? "md:border-r" : ""}`}
              >
                <h3 className="text-sm font-semibold uppercase tracking-upper mb-4">
                  {p.title}
                </h3>
                <p className="text-sm text-text-dim leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
                Package Management
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-heading leading-tight mb-8">
                Pacman
              </h2>
              <p className="text-sm md:text-base text-text-dim leading-relaxed mb-4">
                Pacman keeps the system up to date by synchronizing package lists with the master server. This client/server model also allows the user to download and install packages with a simple command, complete with all required dependencies.
              </p>
              <p className="text-sm md:text-base text-text-dim leading-relaxed">
                Combine that with the Arch User Repository — a community-driven collection of over 90,000 build scripts — and you have access to virtually any software that runs on Linux.
              </p>
            </div>
            <div className="border border-border bg-surface p-8">
              <code className="block font-mono text-sm text-text-dim leading-loose">
                <span className="text-text-muted">$</span> pacman -Syu
                <br />
                <span className="text-text-muted">$</span> pacman -S package-name
                <br />
                <span className="text-text-muted">$</span> pacman -Ss search-term
                <br />
                <span className="text-text-muted">$</span> pacman -R package-name
              </code>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="border border-border bg-surface p-8">
              <code className="block font-mono text-sm text-text-dim leading-loose">
                <span className="text-text-muted">#</span> /etc/pacman.conf
                <br />
                <span className="text-text-muted">[options]</span>
                <br />
                Architecture = auto
                <br />
                Color
                <br />
                ParallelDownloads = 5
                <br />
                <br />
                <span className="text-text-muted">[core]</span>
                <br />
                Include = /etc/pacman.d/mirrorlist
                <br />
                <span className="text-text-muted">[extra]</span>
                <br />
                Include = /etc/pacman.d/mirrorlist
              </code>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
                Configuration
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-heading leading-tight mb-8">
                Your system, your rules
              </h2>
              <p className="text-sm md:text-base text-text-dim leading-relaxed mb-4">
                Every aspect of the system is configured through well-documented, plain-text files. No proprietary configuration tools, no hidden settings, no magic. If something breaks, you know exactly where to look.
              </p>
              <p className="text-sm md:text-base text-text-dim leading-relaxed">
                From the bootloader to the desktop, every component is chosen and configured by you. This transparency is what makes Arch the preferred choice for users who want full control.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-24">
          <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
            Community
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-heading leading-tight mb-16 max-w-2xl">
            Built by its users
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border">
            <div className="p-10 border-b md:border-b-0 md:border-r border-border">
              <h3 className="text-sm font-semibold uppercase tracking-upper mb-4">
                Arch Wiki
              </h3>
              <p className="text-sm text-text-dim leading-relaxed">
                Widely regarded as one of the most comprehensive and well-written Linux documentation resources. Written and maintained entirely by the community.
              </p>
            </div>
            <div className="p-10 border-b md:border-b-0 md:border-r border-border">
              <h3 className="text-sm font-semibold uppercase tracking-upper mb-4">
                AUR
              </h3>
              <p className="text-sm text-text-dim leading-relaxed">
                The Arch User Repository hosts over 90,000 community-maintained build scripts, making virtually any Linux-compatible software available with a single command.
              </p>
            </div>
            <div className="p-10">
              <h3 className="text-sm font-semibold uppercase tracking-upper mb-4">
                Forums & IRC
              </h3>
              <p className="text-sm text-text-dim leading-relaxed">
                Active forums, IRC channels, and mailing lists where experienced users help newcomers and contributors collaborate on improving the distribution.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
                Get Started
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-heading leading-tight mb-4">
                Ready to install?
              </h2>
              <p className="text-sm md:text-base text-text-dim max-w-lg leading-relaxed">
                Download the latest ISO image and follow the installation guide on the wiki.
              </p>
            </div>
            <Link href="/download" className="shrink-0">
              <Button>Download</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
