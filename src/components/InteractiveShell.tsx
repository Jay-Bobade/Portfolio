"use client";

import { useEffect, useState } from "react";
import { Command, Terminal } from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";

/**
 * Global keyboard shortcuts + triggers for Command Menu (Cmd/Ctrl+K)
 * and Interactive Terminal (` backtick).
 */
export function InteractiveShell() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);

  useEffect(() => {
    function handleOpenCmd() {
      setTermOpen(false);
      setCmdOpen(true);
    }
    function handleOpenTerm() {
      setCmdOpen(false);
      setTermOpen(true);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTermOpen(false);
        setCmdOpen((prev) => !prev);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (!isEditable && e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setCmdOpen(false);
        setTermOpen((prev) => !prev);
      }
    }

    window.addEventListener("jay-open-cmd", handleOpenCmd);
    window.addEventListener("jay-open-terminal", handleOpenTerm);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("jay-open-cmd", handleOpenCmd);
      window.removeEventListener("jay-open-terminal", handleOpenTerm);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenTerminal={() => setTermOpen(true)}
      />
      <InteractiveTerminal open={termOpen} onClose={() => setTermOpen(false)} />
    </>
  );
}

/**
 * Compact clickable triggers rendered inside the Hero CTA strip.
 */
export function ShellTriggerButtons() {
  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("jay-open-terminal"))}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
      >
        <Terminal className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
        <span>Terminal</span>
        <kbd className="font-mono-num rounded border border-[var(--color-border)] px-1.5 py-0.5 text-[10px] text-[var(--color-text-dim)]">
          `
        </kbd>
      </button>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("jay-open-cmd"))}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
      >
        <Command className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
        <span>Quick Menu</span>
        <kbd className="font-mono-num rounded border border-[var(--color-border)] px-1.5 py-0.5 text-[10px] text-[var(--color-text-dim)]">
          Ctrl+K
        </kbd>
      </button>
    </div>
  );
}
