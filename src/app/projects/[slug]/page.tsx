import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getGitHubSnapshot } from "@/lib/github";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectDetailContent } from "@/components/ProjectDetailContent";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Manasvi Bhargava`,
      description: project.shortDescription
    }
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const snapshot = await getGitHubSnapshot();
  const repoInfo = snapshot.repoMap[project.repoName];

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>

          <div className="rounded-2xl border border-white/10 bg-[#090b12] p-6 sm:p-8">
            <ProjectDetailContent
              project={project}
              updatedAt={repoInfo?.pushedAt}
              repoLanguage={repoInfo?.language}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
