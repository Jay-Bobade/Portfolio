"use client";

import Image from "next/image";
import { ArrowUpRight, Command, Terminal } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#github-live", label: "GitHub" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="inline-flex min-h-[44px] items-center gap-3 text-sm font-semibold tracking-tight text-[var(--color-text)] transition-colors hover:text-[var(--color-primary)]"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[var(--color-primary)]/50 bg-[var(--color-surface)]">
            <Image
              src="/profile.jpg"
              alt="Jay Bobade portrait"
              width={36}
              height={36}
              priority
              className="h-full w-full scale-110 object-cover object-[54%_20%]"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-[var(--color-text)]">
              Jay Bobade
            </span>
            <span className="font-mono-num text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-dim)]">
              Data &amp; AI Systems
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] sm:px-3 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
          <div className="ml-1 flex items-center gap-1.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("jay-open-terminal"))}
              aria-label="Open interactive terminal"
              title="Open terminal (`)"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 font-mono-num text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Terminal</span>
              <kbd className="rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-1 py-0.5 text-[10px] text-[var(--color-text-dim)]">
                `
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("jay-open-cmd"))}
              aria-label="Open quick command menu"
              title="Quick menu (Ctrl+K or Cmd+K)"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 font-mono-num text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Menu</span>
              <kbd className="rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-1 py-0.5 text-[10px] text-[var(--color-text-dim)]">
                ⌘K
              </kbd>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--color-primary-strong)] px-3.5 text-xs font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary)] sm:text-sm"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
