export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  fork: boolean;
}

const FALLBACK_REPOS: GitHubRepoItem[] = [
  {
    id: 1,
    name: "Ecommerce-sales-dashboard",
    description:
      "Interactive Olist e-commerce sales, logistics, and customer review analytics dashboard built with Python, DuckDB SQL, Plotly, and Streamlit.",
    htmlUrl: "https://github.com/Jay-Bobade/Ecommerce-sales-dashboard",
    homepage: "https://ecommerce-sales-dashboard-h5hx4esvkjh36pdoptl9zg.streamlit.app/",
    language: "Python",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-15T12:46:25Z",
    pushedAt: "2026-12-15T12:46:25Z",
    fork: false,
  },
  {
    id: 2,
    name: "Smart-Mail-Generator",
    description: "Prompt-driven smart email generator powered by Google Gemini API.",
    htmlUrl: "https://github.com/Jay-Bobade/Smart-Mail-Generator",
    homepage: "https://smart-mail-generator-five.vercel.app",
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-05-26T05:33:38Z",
    pushedAt: "2026-05-26T05:33:38Z",
    fork: false,
  },
  {
    id: 3,
    name: "Project-Discuss-Application",
    description: "Real-time web discussion and chat application.",
    htmlUrl: "https://github.com/Jay-Bobade/Project-Discuss-Application",
    homepage: null,
    language: "CSS",
    stars: 0,
    forks: 0,
    updatedAt: "2024-10-18T13:53:42Z",
    pushedAt: "2024-10-18T13:53:42Z",
    fork: false,
  },
];

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export interface GitHubSyncResult {
  repos: GitHubRepoItem[];
  source: "live" | "fallback";
  fetchedAt: string;
}

/**
 * Fetch public repositories for Jay-Bobade directly from GitHub REST API.
 * Uses short revalidation (30s) on SSR and no-store for live client refreshes.
 */
export async function fetchGitHubRepos(options?: {
  noStore?: boolean;
}): Promise<GitHubSyncResult> {
  const fetchedAt = new Date().toISOString();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Jay-Bobade-Portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      "https://api.github.com/users/Jay-Bobade/repos?sort=pushed&direction=desc&per_page=100",
      options?.noStore
        ? { headers, cache: "no-store" }
        : { headers, next: { revalidate: 30 } }
    );

    if (!res.ok) {
      return { repos: FALLBACK_REPOS, source: "fallback", fetchedAt };
    }

    const raw = (await res.json()) as GitHubApiRepo[];
    if (!Array.isArray(raw)) {
      return { repos: FALLBACK_REPOS, source: "fallback", fetchedAt };
    }

    const mapped: GitHubRepoItem[] = raw
      .filter((r) => !r.fork)
      .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        homepage: r.homepage && r.homepage.trim().length > 0 ? r.homepage.trim() : null,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at,
        pushedAt: r.pushed_at,
        fork: r.fork,
      }));

    return {
      repos: mapped.length > 0 ? mapped : FALLBACK_REPOS,
      source: "live",
      fetchedAt,
    };
  } catch {
    return { repos: FALLBACK_REPOS, source: "fallback", fetchedAt };
  }
}
