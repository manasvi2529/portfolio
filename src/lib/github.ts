import { PROJECTS } from "@/data/projects";

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  htmlUrl: string;
  homepage: string | null;
  pushedAt: string;
  updatedAt: string;
  topics: string[];
  fork: boolean;
}

export interface GitHubPortfolioSnapshot {
  username: string;
  profileUrl: string;
  publicRepoCount: number;
  source: "live" | "fallback";
  fetchedAt: string;
  languages: { name: string; count: number; percentage: number }[];
  repoMap: Record<string, GitHubRepoSummary>;
  recentRepos: GitHubRepoSummary[];
}

const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: "vidscope-ai",
    description:
      "Multi-video AI research platform using RAG, hybrid retrieval, evidence-grounded answers and knowledge graphs.",
    language: "Python",
    htmlUrl: "https://github.com/manasvi2529/vidscope-ai",
    homepage: "https://vidscope-ai-8okwgdhhtnaztdshbappjhh.streamlit.app/",
    pushedAt: "2026-12-15T17:52:43Z",
    updatedAt: "2026-12-15T18:03:38Z",
    topics: [],
    fork: false
  },
  {
    name: "ProblemPilot2.0",
    description: "AI-powered problem discovery and project generation platform.",
    language: "Python",
    htmlUrl: "https://github.com/Manasvi2529/ProblemPilot2.0",
    homepage: "https://problem-pilot2-0.vercel.app",
    pushedAt: "2026-12-08T06:32:00Z",
    updatedAt: "2026-12-08T08:16:17Z",
    topics: [],
    fork: false
  },
  {
    name: "Problem2Project-AI",
    description: "Earlier v1 iteration of ProblemPilot AI.",
    language: "Python",
    htmlUrl: "https://github.com/Manasvi2529/Problem2Project-AI",
    homepage: null,
    pushedAt: "2026-11-18T16:27:43Z",
    updatedAt: "2026-11-02T10:41:46Z",
    topics: [],
    fork: false
  },
  {
    name: "CareerCopilot-AI-2.0",
    description: "AI-powered career assistant for resume analysis, ATS scoring, and personalized career guidance.",
    language: "Python",
    htmlUrl: "https://github.com/Manasvi2529/CareerCopilot-AI-2.0",
    homepage: "https://careercopilot-ai-20-mm5mswyqqn7cnmav7tdbzn.streamlit.app",
    pushedAt: "2026-10-28T19:14:57Z",
    updatedAt: "2026-10-28T19:15:01Z",
    topics: [],
    fork: false
  },
  {
    name: "youtube-rag-assistant",
    description: "Conversational YouTube transcript RAG assistant using LangChain, FAISS, and Gemini.",
    language: "Python",
    htmlUrl: "https://github.com/Manasvi2529/youtube-rag-assistant",
    homepage: "https://youtube-rag-assistant-kbjfy7ptzdf29m49e3uv6k.streamlit.app/",
    pushedAt: "2026-10-27T07:12:20Z",
    updatedAt: "2026-10-27T07:12:24Z",
    topics: [],
    fork: false
  },
  {
    name: "MediMind-AI",
    description: "Multilingual AI health voice assistant supporting 10 Indian languages.",
    language: "Python",
    htmlUrl: "https://github.com/Manasvi2529/MediMind-AI",
    homepage: "https://medimind-ai-nk6qxuejc5x8udbmqrtn53.streamlit.app/",
    pushedAt: "2026-10-27T07:10:05Z",
    updatedAt: "2026-10-27T07:10:09Z",
    topics: [],
    fork: false
  },
  {
    name: "CareerCopilot-AI",
    description: "Job market skill-demand & readiness analytics platform using Python and Power BI.",
    language: "Jupyter Notebook",
    htmlUrl: "https://github.com/Manasvi2529/CareerCopilot-AI",
    homepage: null,
    pushedAt: "2026-06-14T06:24:58Z",
    updatedAt: "2026-06-14T06:25:01Z",
    topics: ["python", "pandas", "powerbi", "data-analysis", "skill-gap-analysis"],
    fork: false
  },
  {
    name: "ecommerce-profit-analysis",
    description: "E-Commerce Profit Leakage & Business Analytics Dashboard using Python, Pandas, Plotly and Power BI.",
    language: "Jupyter Notebook",
    htmlUrl: "https://github.com/Manasvi2529/ecommerce-profit-analysis",
    homepage: null,
    pushedAt: "2026-06-12T12:56:47Z",
    updatedAt: "2026-06-12T12:56:51Z",
    topics: [],
    fork: false
  },
  {
    name: "swastya_ai",
    description: "Community disease-outbreak intelligence prototype with DBSCAN geospatial clustering (INOUT HACKS Top 10).",
    language: "JavaScript",
    htmlUrl: "https://github.com/Manasvi2529/swastya_ai",
    homepage: null,
    pushedAt: "2026-04-25T05:03:36Z",
    updatedAt: "2026-04-25T05:03:40Z",
    topics: [],
    fork: false
  }
];

function computeLanguageBreakdown(repos: GitHubRepoSummary[]) {
  const counts: Record<string, number> = {};
  let total = 0;
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts[repo.language] = (counts[repo.language] || 0) + 1;
    total += 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0
    }));
}

function buildSnapshot(
  repos: GitHubRepoSummary[],
  source: "live" | "fallback",
  publicRepoCount: number
): GitHubPortfolioSnapshot {
  const repoMap: Record<string, GitHubRepoSummary> = {};
  for (const r of repos) {
    repoMap[r.name] = r;
  }
  const featuredNames = new Set(PROJECTS.map((p) => p.repoName));
  const recentRepos = repos
    .filter((r) => !r.fork && featuredNames.has(r.name))
    .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());

  return {
    username: "Manasvi2529",
    profileUrl: "https://github.com/Manasvi2529",
    publicRepoCount,
    source,
    fetchedAt: new Date().toISOString(),
    languages: computeLanguageBreakdown(repos),
    repoMap,
    recentRepos
  };
}

export async function getGitHubSnapshot(): Promise<GitHubPortfolioSnapshot> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "manasvi-portfolio-app"
  };

  // Server-only optional token; never exposed to client bundles.
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(
      "https://api.github.com/users/manasvi2529/repos?per_page=100&sort=pushed",
      {
        headers,
        next: { revalidate: 3600 }
      }
    );

    if (!res.ok) {
      return buildSnapshot(FALLBACK_REPOS, "fallback", 13);
    }

    const raw = (await res.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      html_url: string;
      homepage: string | null;
      pushed_at: string;
      updated_at: string;
      topics?: string[];
      fork: boolean;
    }>;

    if (!Array.isArray(raw) || raw.length === 0) {
      return buildSnapshot(FALLBACK_REPOS, "fallback", 13);
    }

    const mapped: GitHubRepoSummary[] = raw.map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      htmlUrl: r.html_url,
      homepage: r.homepage && r.homepage.trim().length > 0 ? r.homepage : null,
      pushedAt: r.pushed_at,
      updatedAt: r.updated_at,
      topics: Array.isArray(r.topics) ? r.topics : [],
      fork: Boolean(r.fork)
    }));

    return buildSnapshot(mapped, "live", mapped.filter((r) => !r.fork).length);
  } catch {
    return buildSnapshot(FALLBACK_REPOS, "fallback", 13);
  }
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "2026";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric"
  });
}
