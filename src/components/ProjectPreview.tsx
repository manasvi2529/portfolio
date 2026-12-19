"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  GitBranch,
  Layers,
  ShieldCheck,
  Cpu,
  MapPin,
  Mic,
  FileSearch,
  PlaySquare,
  Film,
  Workflow
} from "lucide-react";
import { ProjectItem } from "@/data/projects";

interface ProjectPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

function getPreviewIcon(type: ProjectItem["previewType"]) {
  switch (type) {
    case "problempilot":
      return <Cpu className="size-4 text-violet-400" aria-hidden="true" />;
    case "swasthya":
      return <MapPin className="size-4 text-blue-400" aria-hidden="true" />;
    case "medimind":
      return <Mic className="size-4 text-violet-400" aria-hidden="true" />;
    case "careercopilot2":
      return <FileSearch className="size-4 text-blue-400" aria-hidden="true" />;
    case "youtuberag":
      return <PlaySquare className="size-4 text-violet-400" aria-hidden="true" />;
    case "vidscope":
      return <Film className="size-4 text-blue-400" aria-hidden="true" />;
    case "orbit":
      return <Workflow className="size-4 text-violet-400" aria-hidden="true" />;
    default:
      return <Layers className="size-4 text-blue-400" aria-hidden="true" />;
  }
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const shouldRenderImage =
    (project.previewType === "bi-image" || project.previewType === "screenshot") &&
    Boolean(project.screenshotPath) &&
    !imgFailed;

  if (shouldRenderImage && project.screenshotPath) {
    const label =
      project.screenshotLabel ||
      (project.previewType === "bi-image" ? "Power BI Report Screenshot" : "Application Preview");
    const badge =
      project.screenshotBadge ||
      (project.previewType === "bi-image" ? ".pbix + Notebook" : project.primaryLanguage);

    return (
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#090b12]">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={project.screenshotPath}
            alt={project.screenshotAlt || `${project.title} screenshot`}
            fill
            sizes={compact ? "(max-width: 768px) 92vw, 45vw" : "(max-width: 1024px) 92vw, 760px"}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            onError={() => setImgFailed(true)}
          />
        </div>
        <div className="flex items-center justify-between border-t border-white/10 bg-[#0a0d16]/95 px-3 py-1.5 font-mono text-[11px] text-zinc-400">
          <span>{label}</span>
          <span className="text-blue-300">{badge}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#0e111d] via-[#090b13] to-[#0d101b] p-4">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-40"
      />
      <div className="relative space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
            {getPreviewIcon(project.previewType)}
            <span className="font-mono text-[11px] font-medium text-zinc-200">
              {project.repoName}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400">
            <GitBranch className="size-3 text-violet-400" aria-hidden="true" />
            Architecture Flow
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {project.pipelineSteps.map((step, index) => (
            <React.Fragment key={step}>
              <span className="rounded border border-white/10 bg-[#121626]/90 px-2 py-1 font-mono text-[11px] text-zinc-200">
                {step}
              </span>
              {index < project.pipelineSteps.length - 1 && (
                <span className="font-mono text-[10px] text-violet-400" aria-hidden="true">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {!compact && (
          <div className="flex items-center gap-2 border-t border-white/[0.07] pt-2.5 font-mono text-[11px] text-zinc-400">
            <ShieldCheck className="size-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>Verified directly from {project.repoName} repository source code</span>
          </div>
        )}
      </div>
    </div>
  );
}
