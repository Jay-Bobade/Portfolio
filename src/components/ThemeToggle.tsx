"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light";

/**
 * Accessible Light/Dark theme switch synchronized with localStorage
 * and custom "jay-toggle-theme" / "jay-set-theme" window events.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    setTheme(current);

    function applyTheme(next: ThemeMode) {
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("jay-portfolio-theme", next);
      } catch {
        // Ignore storage restriction
      }
      setTheme(next);
    }

    function handleToggle() {
      const active =
        document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(active === "dark" ? "light" : "dark");
    }

    function handleSet(e: Event) {
      const detail = (e as CustomEvent<ThemeMode>).detail;
      if (detail === "light" || detail === "dark") {
        applyTheme(detail);
      }
    }

    window.addEventListener("jay-toggle-theme", handleToggle);
    window.addEventListener("jay-set-theme", handleSet);
    return () => {
      window.removeEventListener("jay-toggle-theme", handleToggle);
      window.removeEventListener("jay-set-theme", handleSet);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("jay-toggle-theme"))}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
      )}
    </button>
  );
}
