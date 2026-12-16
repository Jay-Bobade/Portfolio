"use client";

import {
  ArrowUpRight,
  Copy,
  RefreshCw,
  Search,
  SunMoon,
  Terminal,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { FEATURED_PROJECTS, PROFILE } from "@/data/profile";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions" | "External";
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const items: CommandAction[] = [
      {
        id: "nav-work",
        label: "Go to Featured Case Studies",
        hint: "#work",
        group: "Navigate",
        run: () => jump("work"),
      },
      {
        id: "nav-github",
        label: "Go to Live GitHub Feed",
        hint: "#github-live",
        group: "Navigate",
        run: () => jump("github-live"),
      },
      {
        id: "nav-exp",
        label: "Go to Internships & Education",
        hint: "#experience",
        group: "Navigate",
        run: () => jump("experience"),
      },
      {
        id: "nav-skills",
        label: "Go to Skills & Certifications",
        hint: "#skills",
        group: "Navigate",
        run: () => jump("skills"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        hint: "#contact",
        group: "Navigate",
        run: () => jump("contact"),
      },
      {
        id: "act-theme",
        label: "Toggle Light / Dark Theme",
        hint: "Appearance",
        group: "Actions",
        run: () => {
          window.dispatchEvent(new Event("jay-toggle-theme"));
          onClose();
        },
      },
      {
        id: "act-terminal",
        label: "Open Interactive Terminal",
        hint: "Shortcut: `",
        group: "Actions",
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: "act-sync",
        label: "Sync GitHub Repositories Now",
        hint: "/api/github",
        group: "Actions",
        run: () => {
          window.dispatchEvent(new Event("jay-sync-github"));
          jump("github-live");
        },
      },
      {
        id: "act-copy-email",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        group: "Actions",
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
      {
        id: "ext-streamlit",
        label: "Open Live Ecommerce Sales Dashboard",
        hint: "Streamlit",
        group: "External",
        run: () => {
          window.open(FEATURED_PROJECTS[0].liveUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-github",
        label: "Open GitHub Profile (Jay-Bobade)",
        hint: "github.com",
        group: "External",
        run: () => {
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-linkedin",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com",
        group: "External",
        run: () => {
          window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
    return items;
  }, [onClose, onOpenTerminal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or section (e.g. terminal, github, email)..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Available commands">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-[var(--color-text-muted)]">
              No matching commands found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={item.run}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      selected
                        ? "bg-[var(--color-primary-strong)] text-[var(--color-on-primary)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.id === "act-terminal" ? (
                        <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : item.id === "act-theme" ? (
                        <SunMoon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : item.id === "act-sync" ? (
                        <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : item.id === "act-copy-email" ? (
                        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`font-mono-num text-xs ${
                        selected ? "text-emerald-100" : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {item.hint}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="font-mono-num flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-[11px] text-[var(--color-text-muted)]">
          <span>Arrows to move · Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
