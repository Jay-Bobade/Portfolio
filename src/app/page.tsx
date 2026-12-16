import {
  ArrowUpRight,
  Briefcase,
  Database,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { AmbientGridCanvas } from "@/components/AmbientGridCanvas";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { InteractiveShell, ShellTriggerButtons } from "@/components/InteractiveShell";
import { LiveGithubSection } from "@/components/LiveGithubSection";
import { Navbar } from "@/components/Navbar";
import { SkillsSection } from "@/components/SkillsSection";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/profile";
import { fetchGitHubRepos } from "@/lib/github";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const githubSync = await fetchGitHubRepos({ noStore: true });
  const repoMap = new Map(githubSync.repos.map((r) => [r.name.toLowerCase(), r]));
  const latestPush = githubSync.repos[0]?.pushedAt
    ? githubSync.repos[0].pushedAt.slice(0, 10)
    : "2026-12-15";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar />
      <InteractiveShell />

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 sm:py-16">
        {/* Asymmetric Hero Split */}
        <section className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-6 sm:p-10">
          <AmbientGridCanvas />
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" aria-hidden="true" />
                <span className="font-mono-num text-xs font-medium text-[var(--color-text-muted)]">
                  {PROFILE.headline}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl">
                {PROFILE.name}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-primary-strong)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
                >
                  <span>Explore Featured Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <CopyEmailButton email={PROFILE.email} compact />
                <ShellTriggerButtons />
              </div>
            </div>

            {/* Technical Snapshot Telemetry Card */}
            <aside
              aria-label="Profile Snapshot"
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                  Profile Snapshot
                </span>
                <span className="font-mono-num text-xs text-[var(--color-text-muted)]">
                  B.Tech CSE &apos;27
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-muted)]">Current Role</dt>
                  <dd className="text-right font-medium text-[var(--color-text)]">
                    Bud Ecosystem (AI Agent Intern)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-muted)]">Base / Target</dt>
                  <dd className="text-right font-medium text-[var(--color-text)]">
                    Kolhapur -&gt; Pune (Full-Time)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-muted)]">Core Focus</dt>
                  <dd className="text-right font-medium text-[var(--color-text)]">
                    SQL, Python, BI, Gemini Agents
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-muted)]">GitHub Repos</dt>
                  <dd className="font-mono-num text-right font-semibold text-[var(--color-primary)]">
                    {githubSync.repos.length} public (last push {latestPush})
                  </dd>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--color-border)] pt-4">
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                  <p className="font-mono-num text-xs text-[var(--color-text-muted)]">Olist Orders</p>
                  <p className="font-mono-num mt-0.5 text-lg font-bold text-[var(--color-text)]">
                    96,203
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                  <p className="font-mono-num text-xs text-[var(--color-text-muted)]">Certifications</p>
                  <p className="font-mono-num mt-0.5 text-lg font-bold text-[var(--color-accent)]">
                    6 Verified
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Featured Case Studies & Projects */}
        <section id="work" className="scroll-mt-20 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
            <div>
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                Selected Projects
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
                Featured Analytics &amp; AI Builds
              </h2>
            </div>
            <p className="text-sm text-[var(--color-text-muted)]">
              Built with Python, DuckDB SQL, Gemini API, and Node.js.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, index) => {
              const liveRepo = project.repoName
                ? repoMap.get(project.repoName.toLowerCase())
                : undefined;
              const githubHref = liveRepo?.htmlUrl ?? project.githubUrl;
              const liveHref = liveRepo?.homepage ?? project.liveUrl;
              const isLead = index === 0;

              return (
                <article
                  key={project.id}
                  className={`flex flex-col justify-between rounded-xl border bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-primary)] ${
                    isLead
                      ? "border-[var(--color-primary)]/60 md:col-span-2"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                        <Database className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.category}
                      </span>
                      {project.badge ? (
                        <span className="font-mono-num rounded border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--color-accent)]">
                          {project.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold text-[var(--color-text)]">
                      {project.title}
                    </h3>

                    <dl
                      className={`mt-4 grid gap-3 ${
                        isLead ? "md:grid-cols-3" : "grid-cols-1"
                      }`}
                    >
                      <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)]/60 p-3.5">
                        <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-dim)]">
                          Problem
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {project.problem}
                        </dd>
                      </div>

                      <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)]/60 p-3.5">
                        <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                          Approach
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {project.approach}
                        </dd>
                      </div>

                      <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)]/60 p-3.5">
                        <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                          Outcome
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text)]/90">
                          {project.outcome}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)]/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-num rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {githubHref || liveHref ? (
                      <div className="flex flex-wrap gap-2">
                        {githubHref ? (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                        {liveHref ? (
                          <a
                            href={liveHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--color-primary-strong)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
                          >
                            <span>Open Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Live GitHub Feed */}
        <LiveGithubSection initialSync={githubSync} githubUrl={PROFILE.githubUrl} />

        {/* Experience & Education */}
        <section id="experience" className="scroll-mt-20 space-y-6">
          <div className="border-b border-[var(--color-border)] pb-4">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              Background
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
              Internships &amp; Education
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {EXPERIENCES.map((exp) => (
                <article
                  key={`${exp.company}-${exp.role}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                      <div>
                        <h3 className="text-base font-bold text-[var(--color-text)]">{exp.role}</h3>
                        <p className="text-sm text-[var(--color-text-muted)]">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-mono-num rounded px-2.5 py-0.5 text-xs font-medium ${
                        exp.current
                          ? "border border-[var(--color-success)]/40 bg-[var(--color-success)]/10 text-[var(--color-success)]"
                          : "border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)]"
                      }`}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <aside className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
                <h3 className="text-base font-bold text-[var(--color-text)]">Education</h3>
              </div>

              <div className="mt-4 space-y-4">
                <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)] p-4">
                  <p className="text-sm font-semibold text-[var(--color-text)]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    {PROFILE.education.institution} ({PROFILE.education.university})
                  </p>
                  <div className="font-mono-num mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-primary)]">
                      Graduating {PROFILE.education.graduationYear}
                    </span>
                    <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-accent)]">
                      CGPA: {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)] p-3">
                    <p className="text-[var(--color-text-muted)]">HSC (Class XII)</p>
                    <p className="font-mono-num mt-1 text-sm font-semibold text-[var(--color-text)]">
                      {PROFILE.education.hsc}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)] p-3">
                    <p className="text-[var(--color-text-muted)]">SSC (Class X)</p>
                    <p className="font-mono-num mt-1 text-sm font-semibold text-[var(--color-text)]">
                      {PROFILE.education.ssc}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-bg)] p-3 text-xs text-[var(--color-text-muted)]">
                  <span className="font-semibold text-[var(--color-text)]">Languages:</span>{" "}
                  {PROFILE.languages.join(", ")} (Speak, Read, Write)
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Skills & Certifications */}
        <SkillsSection
          skillGroups={SKILL_GROUPS}
          certifications={CERTIFICATIONS}
          achievements={ACHIEVEMENTS}
        />

        {/* Contact Footer */}
        <footer
          id="contact"
          className="scroll-mt-20 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                Contact
              </p>
              <h2 className="text-2xl font-bold text-[var(--color-text)]">
                Open to Full-Time Data &amp; AI Roles in Pune
              </h2>
              <p className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  {PROFILE.location} · Available in {PROFILE.preferredLocation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  <span className="font-mono-num">{PROFILE.phone}</span>
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton email={PROFILE.email} />
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-primary-strong)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
