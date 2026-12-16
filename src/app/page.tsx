import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  Database,
  GraduationCap,
  Layers,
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

const HERO_STACK = ["DuckDB SQL", "Python", "Streamlit", "Power BI", "Gemini API", "Node.js"];

export default async function HomePage() {
  const githubSync = await fetchGitHubRepos({ noStore: true });
  const repoMap = new Map(githubSync.repos.map((r) => [r.name.toLowerCase(), r]));
  const latestPush = githubSync.repos[0]?.pushedAt
    ? githubSync.repos[0].pushedAt.slice(0, 10)
    : "2026-12-16";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar />
      <InteractiveShell />

      <main className="mx-auto max-w-6xl space-y-24 px-4 py-10 sm:px-6 sm:py-14">
        {/* Asymmetric Obsidian Bento Hero */}
        <section aria-label="Introduction" className="grid gap-4 lg:grid-cols-12">
          <div className="bg-bento-grid bento-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-9 lg:col-span-7">
            <AmbientGridCanvas />
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-inset)]/90 px-3.5 py-1">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--color-success)]"
                  aria-hidden="true"
                />
                <span className="font-mono-num text-xs font-medium text-[var(--color-text-muted)]">
                  {PROFILE.headline}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.08] font-bold tracking-tight text-[var(--color-text)]">
                {PROFILE.name}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-[17px]">
                {PROFILE.bio}
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-primary-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary)]"
              >
                <span>Explore Featured Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <CopyEmailButton email={PROFILE.email} compact />
              <ShellTriggerButtons />
            </div>
          </div>

          {/* Right Bento Telemetry Grid */}
          <aside aria-label="Profile Snapshot" className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="bento-card col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                  Profile Telemetry
                </span>
                <span className="font-mono-num rounded-md border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]">
                  B.Tech CSE &apos;27
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--color-primary)]/45 bg-[var(--color-surface-inset)] ring-2 ring-[var(--color-primary)]/15">
                  <Image
                    src="/profile.jpg"
                    alt="Jay Bobade"
                    fill
                    sizes="96px"
                    priority
                    className="scale-110 object-cover object-[54%_20%]"
                  />
                </div>

                <dl className="flex-1 space-y-2 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Current Role</dt>
                    <dd className="text-right font-medium text-[var(--color-text)]">
                      Bud Ecosystem (AI Intern)
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Base / Target</dt>
                    <dd className="text-right font-medium text-[var(--color-text)]">
                      Kolhapur -&gt; Pune
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Degree CGPA</dt>
                    <dd className="font-mono-num text-right font-medium text-[var(--color-text)]">
                      {PROFILE.education.cgpa}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="bento-card flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <p className="font-mono-num text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                Dataset Scale
              </p>
              <div className="mt-3">
                <p className="font-mono-num text-2xl font-bold text-[var(--color-primary)]">
                  96,203
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  Olist Orders in DuckDB
                </p>
              </div>
            </div>

            <div className="bento-card flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <p className="font-mono-num text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                GitHub Sync
              </p>
              <div className="mt-3">
                <p className="font-mono-num text-2xl font-bold text-[var(--color-accent)]">
                  {githubSync.repos.length} Live
                </p>
                <p className="font-mono-num mt-1 text-xs text-[var(--color-text-muted)]">
                  Pushed {latestPush}
                </p>
              </div>
            </div>

            <div className="bento-card col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                  Core Stack &amp; Credentials
                </span>
                <span className="font-mono-num text-xs font-semibold text-[var(--color-primary)]">
                  6 Verified Certs
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {HERO_STACK.map((item) => (
                  <span
                    key={item}
                    className="font-mono-num rounded-md border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-text)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Featured Engineering Case Studies */}
        <section id="work" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
            <div>
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                Selected Work
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
                Featured Analytics &amp; AI Builds
              </h2>
            </div>
            <p className="font-mono-num text-xs text-[var(--color-text-muted)]">
              Problem · Approach · Outcome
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
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={project.id}
                  className={`bento-card flex flex-col justify-between rounded-2xl border bg-[var(--color-surface)] p-6 hover:-translate-y-0.5 ${
                    isLead
                      ? "border-[var(--color-border-strong)] border-l-2 border-l-[var(--color-primary)] md:col-span-2"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                        <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-1.5 py-0.5 text-[11px] text-[var(--color-text-muted)]">
                          {numLabel}
                        </span>
                        <Database className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.category}
                      </span>
                      {project.badge ? (
                        <span className="font-mono-num rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 px-3 py-0.5 text-xs font-semibold text-[var(--color-accent)]">
                          {project.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-[var(--color-text)] sm:text-2xl">
                      {project.title}
                    </h3>

                    <dl className={`mt-4 grid gap-3 ${isLead ? "md:grid-cols-3" : "grid-cols-1"}`}>
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-4">
                        <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-dim)]">
                          Problem
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {project.problem}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-4">
                        <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                          Approach
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {project.approach}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-4">
                        <dt className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                          Outcome
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text)]">
                          {project.outcome}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)]/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-num rounded-md border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-2.5 py-0.5 text-xs text-[var(--color-text-muted)]"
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
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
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
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--color-primary-strong)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary)]"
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

        {/* Experience Timeline & Education Bento */}
        <section id="experience" className="scroll-mt-24 space-y-6">
          <div className="border-b border-[var(--color-border)] pb-4">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              Background
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
              Internships &amp; Education
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="relative space-y-5 border-l border-[var(--color-border)] pl-5 lg:col-span-7">
              {EXPERIENCES.map((exp) => (
                <article
                  key={`${exp.company}-${exp.role}`}
                  className="bento-card relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <span
                    className={`absolute top-7 -left-[27px] h-3 w-3 rounded-full border-2 border-[var(--color-bg)] ${
                      exp.current ? "bg-[var(--color-success)]" : "bg-[var(--color-text-dim)]"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-base font-bold text-[var(--color-text)]">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-[var(--color-text-muted)]">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-mono-num rounded-md px-2.5 py-0.5 text-xs font-medium ${
                        exp.current
                          ? "border border-[var(--color-success)]/40 bg-[var(--color-success)]/10 text-[var(--color-success)]"
                          : "border border-[var(--color-border)] bg-[var(--color-surface-inset)] text-[var(--color-text-muted)]"
                      }`}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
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

            <aside className="bento-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[var(--color-text)]">
                  Education
                </h3>
              </div>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-4">
                  <p className="text-sm font-semibold text-[var(--color-text)]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    {PROFILE.education.institution} ({PROFILE.education.university})
                  </p>
                  <div className="font-mono-num mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-primary)]">
                      Graduating {PROFILE.education.graduationYear}
                    </span>
                    <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-accent)]">
                      CGPA: {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-3.5">
                    <p className="text-[var(--color-text-muted)]">HSC (Class XII)</p>
                    <p className="font-mono-num mt-1 text-sm font-semibold text-[var(--color-text)]">
                      {PROFILE.education.hsc}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-3.5">
                    <p className="text-[var(--color-text-muted)]">SSC (Class X)</p>
                    <p className="font-mono-num mt-1 text-sm font-semibold text-[var(--color-text)]">
                      {PROFILE.education.ssc}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-inset)] p-3.5 text-xs text-[var(--color-text-muted)]">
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

        {/* Contact Bento Footer */}
        <footer
          id="contact"
          className="scroll-mt-24 rounded-2xl border border-[var(--color-border-strong)] border-t-2 border-t-[var(--color-primary)] bg-[var(--color-surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                Contact
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">
                Open to Full-Time Data &amp; AI Roles in Pune
              </h2>
              <p className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  {PROFILE.location} · Available in {PROFILE.preferredLocation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  <span className="font-mono-num">{PROFILE.phone}</span>
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton email={PROFILE.email} />
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-primary-strong)] px-4 py-2 text-sm font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-inset)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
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
