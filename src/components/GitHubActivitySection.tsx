import React from "react";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { GitHubPortfolioSnapshot, formatShortDate } from "@/lib/github";
import { Reveal } from "@/components/MotionPrimitives";

interface GitHubActivitySectionProps {
  snapshot: GitHubPortfolioSnapshot;
}

const LANG_COLORS: Record<string, string> = {
  Python: "bg-violet-500",
  "Jupyter Notebook": "bg-blue-500",
  JavaScript: "bg-indigo-400",
  TypeScript: "bg-sky-400"
};

export function GitHubActivitySection({ snapshot }: GitHubActivitySectionProps) {
  return (
    <section id="github" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
              04 · Open Source
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              GitHub Repositories &amp; Activity
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400">
              Verified repositories from{" "}
              <span className="font-mono text-zinc-200">github.com/{snapshot.username}</span>, including primary language distribution and recent commits.
            </p>
          </div>

          <a
            href={snapshot.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
          >
            <GithubIcon className="size-4" />
            Visit GitHub Profile
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="rounded-xl border border-white/10 bg-[#0b0e17] p-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Public Repositories
                </p>
                <p className="mt-1 text-3xl font-semibold text-zinc-50">
                  {snapshot.publicRepoCount}
                </p>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                {snapshot.source === "live" ? "Live GitHub Sync" : "Verified Snapshot"}
              </span>
            </div>

            <div className="mt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Primary Repository Languages
              </p>

              <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                {snapshot.languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${Math.max(lang.percentage, 6)}%` }}
                    className={LANG_COLORS[lang.name] || "bg-zinc-500"}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              <ul className="mt-4 space-y-2.5">
                {snapshot.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between text-xs text-zinc-300"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`size-2.5 rounded-full ${
                          LANG_COLORS[lang.name] || "bg-zinc-500"
                        }`}
                      />
                      <span>{lang.name}</span>
                    </span>
                    <span className="font-mono text-zinc-400">
                      {lang.count} {lang.count === 1 ? "repo" : "repos"} ({lang.percentage}%)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="rounded-xl border border-white/10 bg-[#0b0e17] p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Recent Highlighted Repositories
            </p>
            <div className="mt-4 divide-y divide-white/[0.07]">
              {snapshot.recentRepos.slice(0, 6).map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <GitCommitHorizontal
                        className="size-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-sm font-medium text-zinc-100 transition-colors group-hover:text-violet-300">
                        {repo.name}
                      </span>
                      {repo.language && (
                        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    {repo.description && (
                      <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
                        {repo.description}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                    <span>{formatShortDate(repo.pushedAt)}</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
