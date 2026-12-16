"use client";

import { Terminal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/profile";
import type { GitHubSyncResult } from "@/lib/github";

interface TerminalLine {
  id: number;
  kind: "input" | "output";
  text: string;
}

interface InteractiveTerminalProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "skills",
  "experience",
  "certs",
  "github",
  "theme",
  "contact",
  "clear",
];

export function InteractiveTerminal({ open, onClose }: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: "output",
      text: "Jay Bobade Portfolio Shell (type `help` or click a command below; press Esc or type `exit` to close)",
    },
  ]);
  const [command, setCommand] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  useEffect(() => {
    if (!open) return;
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose, open]);

  async function runCommand(rawCmd: string) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistCursor(-1);
    setCommand("");

    if (lower === "clear") {
      setLines([]);
      return;
    }
    if (lower === "exit" || lower === "quit") {
      onClose();
      return;
    }

    const inputLine: TerminalLine = {
      id: Date.now(),
      kind: "input",
      text: `jay@portfolio:~$ ${trimmed}`,
    };

    let outputText = "";

    if (lower === "help") {
      outputText =
        "Available commands: whoami | projects | skills | experience | certs | github | theme | contact | clear | exit";
    } else if (lower === "theme" || lower === "theme dark" || lower === "theme light") {
      if (lower === "theme dark" || lower === "theme light") {
        const mode = lower.endsWith("light") ? "light" : "dark";
        window.dispatchEvent(new CustomEvent("jay-set-theme", { detail: mode }));
        outputText = `Switched appearance to ${mode} mode.`;
      } else {
        window.dispatchEvent(new Event("jay-toggle-theme"));
        outputText = "Toggled Light / Dark appearance.";
      }
    } else if (lower === "whoami") {
      outputText = [
        `${PROFILE.fullName} — ${PROFILE.headline}`,
        `Education: ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.graduationYear}, CGPA ${PROFILE.education.cgpa})`,
        `Location: ${PROFILE.location} | Target: Full-time roles in ${PROFILE.preferredLocation}`,
      ].join("\n");
    } else if (lower === "projects") {
      outputText = FEATURED_PROJECTS.map(
        (p, idx) =>
          `${idx + 1}. ${p.title} [${p.stack.join(", ")}]${p.liveUrl ? ` -> ${p.liveUrl}` : ""}`
      ).join("\n");
    } else if (lower === "skills") {
      outputText = SKILL_GROUPS.map((g) => `${g.label}: ${g.items.join(", ")}`).join("\n");
    } else if (lower === "experience") {
      outputText = EXPERIENCES.map(
        (e) => `- ${e.role} @ ${e.company} (${e.period}): ${e.bullets[0]}`
      ).join("\n");
    } else if (lower === "certs") {
      outputText = CERTIFICATIONS.map(
        (c) => `- ${c.title} (${c.issuer})${c.detail ? ` [${c.detail}]` : ""}`
      ).join("\n");
    } else if (lower === "contact") {
      outputText = [
        `Email:    ${PROFILE.email}`,
        `Phone:    ${PROFILE.phone}`,
        `GitHub:   ${PROFILE.githubUrl}`,
        `LinkedIn: ${PROFILE.linkedinUrl}`,
      ].join("\n");
    } else if (lower === "github") {
      setLines((prev) => [
        ...prev,
        inputLine,
        { id: Date.now() + 1, kind: "output", text: "Fetching live repos from /api/github..." },
      ]);
      try {
        const res = await fetch("/api/github", { cache: "no-store" });
        const data = (await res.json()) as GitHubSyncResult;
        const repoLines = data.repos.map(
          (r) =>
            `- ${r.name} (${r.language || "Code"}, pushed ${r.pushedAt.slice(0, 10)}) -> ${r.htmlUrl}`
        );
        setLines((prev) => [
          ...prev,
          {
            id: Date.now() + 2,
            kind: "output",
            text: [`Source: ${data.source} (${data.repos.length} repos)`, ...repoLines].join("\n"),
          },
        ]);
      } catch {
        setLines((prev) => [
          ...prev,
          { id: Date.now() + 2, kind: "output", text: "Failed to reach /api/github." },
        ]);
      }
      return;
    } else {
      outputText = `Command not found: ${trimmed}. Type 'help' for valid commands.`;
    }

    setLines((prev) => [
      ...prev,
      inputLine,
      { id: Date.now() + 1, kind: "output", text: outputText },
    ]);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      onClick={onClose}
    >
      <div
        className="flex h-[75vh] max-h-[540px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-inset)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <span className="font-mono-num text-xs font-semibold text-[var(--color-text)]">
              jay-bobade@portfolio ~ interactive-shell
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close interactive terminal"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-[var(--color-border)]/70 bg-[var(--color-bg)] px-3 py-2">
          {QUICK_COMMANDS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void runCommand(q)}
              className="font-mono-num cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="font-mono-num flex-1 space-y-2.5 overflow-y-auto p-4 text-xs leading-relaxed">
          {lines.map((line) => (
            <pre
              key={line.id}
              className={`whitespace-pre-wrap break-words font-mono ${
                line.kind === "input"
                  ? "text-[var(--color-accent)]"
                  : "text-[var(--color-text)]"
              }`}
            >
              {line.text}
            </pre>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runCommand(command);
          }}
          className="font-mono-num flex items-center gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs"
        >
          <span className="shrink-0 font-semibold text-[var(--color-success)]">
            jay@portfolio:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && cmdHistory.length > 0) {
                e.preventDefault();
                const nextIdx = Math.min(histCursor + 1, cmdHistory.length - 1);
                setHistCursor(nextIdx);
                setCommand(cmdHistory[nextIdx]);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                if (histCursor <= 0) {
                  setHistCursor(-1);
                  setCommand("");
                } else {
                  const nextIdx = histCursor - 1;
                  setHistCursor(nextIdx);
                  setCommand(cmdHistory[nextIdx]);
                }
              }
            }}
            placeholder="Type a command (help, whoami, github, projects)..."
            aria-label="Terminal command input"
            className="w-full bg-transparent text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
