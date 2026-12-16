"use client";

import { ArrowUpRight, Command, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#github-live", label: "GitHub Live" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--color-text)] transition-colors hover:text-[var(--color-primary)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-mono-num">JAY BOBADE</span>
        </a>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-md px-2.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] sm:px-3 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("jay-open-terminal"))}
            aria-label="Open interactive terminal"
            title="Open terminal (`)"
            className="ml-1 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 font-mono-num text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Terminal</span>
            <kbd className="rounded border border-[var(--color-border)] px-1 py-0.5 text-[10px] text-[var(--color-text-dim)]">
              `
            </kbd>
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("jay-open-cmd"))}
            aria-label="Open quick command menu"
            title="Quick menu (Ctrl+K or Cmd+K)"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 font-mono-num text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Menu</span>
            <kbd className="rounded border border-[var(--color-border)] px-1 py-0.5 text-[10px] text-[var(--color-text-dim)]">
              ⌘K
            </kbd>
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:text-sm"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
