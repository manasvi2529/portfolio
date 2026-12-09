"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { ProjectDetailContent } from "@/components/ProjectDetailContent";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  updatedAt?: string;
  repoLanguage?: string | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  updatedAt,
  repoLanguage,
  onClose
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090b12] p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300 transition-colors hover:text-violet-200"
          >
            Open Dedicated Page
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        <ProjectDetailContent
          project={project}
          updatedAt={updatedAt}
          repoLanguage={repoLanguage}
        />
      </div>
    </div>
  );
}
