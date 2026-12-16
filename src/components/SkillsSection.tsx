"use client";

import { Award, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import type { CertificationItem, SkillGroup } from "@/data/profile";

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
  certifications: CertificationItem[];
  achievements: string[];
}

export function SkillsSection({
  skillGroups,
  certifications,
  achievements,
}: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | SkillGroup["id"]>("all");

  const visibleGroups =
    activeTab === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeTab);

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        <div>
          <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Capabilities &amp; Credentials
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
            Verified Skills &amp; Certifications
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5"
          role="tablist"
          aria-label="Skill category filters"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            className={`min-h-[38px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${
              activeTab === "all"
                ? "bg-[var(--color-primary-strong)] text-[var(--color-on-primary)]"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
            }`}
          >
            All ({skillGroups.reduce((sum, g) => sum + g.items.length, 0)})
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeTab === group.id}
              onClick={() => setActiveTab(group.id)}
              className={`min-h-[38px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${
                activeTab === group.id
                  ? "bg-[var(--color-primary-strong)] text-[var(--color-on-primary)]"
                  : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className="bento-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
          >
            <h3 className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-2.5 py-1 text-xs font-medium text-[var(--color-text)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="bento-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-3">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-[var(--color-text)]">
              Certifications (6 Verified)
            </h3>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-3.5"
              >
                <p className="text-sm font-semibold text-[var(--color-text)]">{cert.title}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">{cert.issuer}</p>
                {cert.detail ? (
                  <p className="font-mono-num mt-1.5 text-[11px] font-medium text-[var(--color-accent)]">
                    {cert.detail}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="bento-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-2">
          <h3 className="font-display text-base font-bold text-[var(--color-text)]">
            Achievements &amp; Campus Roles
          </h3>
          <ul className="mt-4 space-y-3">
            {achievements.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted)]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
