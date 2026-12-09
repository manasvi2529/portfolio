import React from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ExternalLink,
  Layers,
  Wrench
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectItem } from "@/data/projects";
import { ProjectPreview } from "@/components/ProjectPreview";
import { formatShortDate } from "@/lib/github";

interface ProjectDetailContentProps {
  project: ProjectItem;
  updatedAt?: string;
  repoLanguage?: string | null;
}

export function ProjectDetailContent({
  project,
  updatedAt,
  repoLanguage
}: ProjectDetailContentProps) {
  const effectiveUpdated = formatShortDate(updatedAt || project.fallbackUpdatedAt);
  const effectiveLanguage = repoLanguage || project.primaryLanguage;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-300">
          {project.category}
        </span>
        <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300">
          {project.statusBadge}
        </span>
        {project.achievementBadge && (
          <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-200">
            <Award className="size-3.5" aria-hidden="true" />
            {project.achievementBadge}
          </span>
        )}
        <span className="ml-auto font-mono text-xs text-zinc-500">
          {effectiveLanguage} · Updated {effectiveUpdated}
        </span>
      </div>

      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          {project.title}
        </h2>
        <p className="mt-1.5 text-sm text-zinc-400 sm:text-base">{project.subtitle}</p>
      </div>

      <ProjectPreview project={project} />

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-violet-400/50 hover:bg-white/[0.08]"
        >
          <GithubIcon className="size-4" />
          View Repository
        </a>

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:from-violet-500 hover:to-blue-500"
          >
            {project.liveDemoLabel || "Live Demo"}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {project.liveDemoNote && (
        <p className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-400">
          <span className="font-mono text-zinc-300">Deployment note:</span> {project.liveDemoNote}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-violet-400">
            Problem Statement
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {project.problemStatement}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Solution Overview
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {project.solutionSummary}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <CheckCircle2 className="size-4 text-emerald-400" aria-hidden="true" />
          Verified Features
        </h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-sm text-zinc-300">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet-400" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <Wrench className="size-4 text-blue-400" aria-hidden="true" />
          My Implementation
        </h3>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-300">
          {project.implementationDetails.map((detail, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-1 font-mono text-xs text-zinc-500">0{idx + 1}</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <AlertTriangle className="size-4 text-amber-400" aria-hidden="true" />
          Engineering Challenges &amp; Current Scope
        </h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-300">
          {project.challengesAndTradeoffs.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-400/80" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
          <Layers className="size-3.5 text-violet-400" aria-hidden="true" />
          Technology Stack
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
