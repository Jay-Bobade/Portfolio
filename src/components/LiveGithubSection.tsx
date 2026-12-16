"use client";

import { ArrowUpRight, GitBranch, RefreshCw, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { GitHubSyncResult } from "@/lib/github";

interface LiveGithubSectionProps {
  initialSync: GitHubSyncResult;
  githubUrl: string;
}

const LANG_DOT_COLORS: Record<string, string> = {
  Python: "bg-emerald-400",
  TypeScript: "bg-cyan-400",
  JavaScript: "bg-amber-400",
  HTML: "bg-orange-400",
};

function formatUtcDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

export function LiveGithubSection({ initialSync, githubUrl }: LiveGithubSectionProps) {
  const [syncData, setSyncData] = useState<GitHubSyncResult>(initialSync);
  const [refreshing, setRefreshing] = useState(false);

  const refreshNow = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      if (res.ok) {
        const nextData = (await res.json()) as GitHubSyncResult;
        setSyncData(nextData);
      }
    } catch {
      // Keep previous snapshot when offline
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    function handleVisibility() {
      if (document.visibilityState === "visible") {
        void refreshNow();
      }
    }
    function handleSyncEvent() {
      void refreshNow();
    }
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("jay-sync-github", handleSyncEvent);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("jay-sync-github", handleSyncEvent);
    };
  }, [refreshNow]);

  return (
    <section id="github-live" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        <div>
          <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Live Repository Feed
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
            Synced Directly From GitHub
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            New repositories and recent pushes under{" "}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-primary)] underline decoration-[var(--color-border-strong)] underline-offset-4 hover:decoration-[var(--color-primary)]"
            >
              github.com/Jay-Bobade
            </a>{" "}
            appear automatically on refresh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-num inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs text-[var(--color-text-muted)]">
            <span
              className={`h-2 w-2 rounded-full ${
                syncData.source === "live" ? "bg-[var(--color-success)]" : "bg-[var(--color-accent)]"
              }`}
              aria-hidden="true"
            />
            {syncData.source === "live" ? "GitHub API Live" : "Snapshot Fallback"}
            {" | "}
            {syncData.repos.length} repos
          </span>

          <button
            type="button"
            onClick={refreshNow}
            disabled={refreshing}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)] disabled:cursor-wait disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[var(--color-primary)] ${refreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>{refreshing ? "Syncing..." : "Sync GitHub Now"}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {syncData.repos.map((repo) => {
          const dotColor = repo.language
            ? (LANG_DOT_COLORS[repo.language] ?? "bg-[var(--color-text-dim)]")
            : "bg-[var(--color-text-dim)]";

          return (
            <article
              key={repo.id}
              className="bento-card flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-mono-num break-words text-base font-semibold text-[var(--color-text)]">
                    {repo.name}
                  </h3>
                  {repo.language ? (
                    <span className="font-mono-num inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text)]">
                      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
                      {repo.language}
                    </span>
                  ) : null}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {repo.description || "Public repository hosted under github.com/Jay-Bobade."}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-[var(--color-border)]/80 pt-3">
                <div className="font-mono-num flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                  <span>Pushed: {formatUtcDate(repo.pushedAt)}</span>
                  <span className="inline-flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.forks}
                    </span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {repo.homepage ? (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[var(--color-primary-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary)]"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
