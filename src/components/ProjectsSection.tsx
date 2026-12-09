"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award, ExternalLink, Eye } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/projects";
import { GitHubRepoSummary, formatShortDate } from "@/lib/github";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { Reveal } from "@/components/MotionPrimitives";

interface ProjectsSectionProps {
  repoMap: Record<string, GitHubRepoSummary>;
}

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack & AI",
  "AI & Voice / RAG",
  "Data & BI"
];

export function ProjectsSection({ repoMap }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const activeRepo = activeProject ? repoMap[activeProject.repoName] : undefined;

  return (
    <section id="projects" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
              03 · Selected Work
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Featured Engineering, AI &amp; Analytics Projects
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Every project below is verified directly against its public GitHub repository—covering full-stack AI platforms, hackathon prototypes, multilingual voice assistants, RAG pipelines, and Power BI dashboards.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all ${
                    isSelected
                      ? "border border-violet-500/50 bg-violet-500/20 text-violet-100"
                      : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const liveRepo = repoMap[project.repoName];
            const repoUpdated = formatShortDate(
              liveRepo?.pushedAt || project.fallbackUpdatedAt
            );
            const repoLang = liveRepo?.language || project.primaryLanguage;

            return (
              <Reveal
                key={project.slug}
                delay={idx * 0.04}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0e17] p-5 transition-all hover:border-violet-500/40 hover:bg-[#0e121e] sm:p-6"
              >
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-violet-300">
                        {project.category}
                      </span>
                      {project.achievementBadge && (
                        <span className="inline-flex items-center gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                          <Award className="size-3" aria-hidden="true" />
                          {project.achievementBadge}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {repoLang} · {repoUpdated}
                    </span>
                  </div>

                  <ProjectPreview project={project} compact />

                  <div className="mt-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-50">
                        {project.title}
                      </h3>
                      <span className="shrink-0 rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        {project.statusBadge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 6 && (
                      <span className="rounded border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                        +{project.technologies.length - 6} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25"
                    >
                      <Eye className="size-3.5" aria-hidden="true" />
                      View Details
                    </button>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      Case Study
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={liveRepo?.htmlUrl || project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`GitHub repository for ${project.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      <GithubIcon className="size-3.5" />
                      <span>Code</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-300 transition-colors hover:text-blue-200"
                      >
                        <span>Demo</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        updatedAt={activeRepo?.pushedAt}
        repoLanguage={activeRepo?.language}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
