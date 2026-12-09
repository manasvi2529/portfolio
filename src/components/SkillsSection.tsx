import React from "react";
import { BarChart3, BrainCircuit, Code2, Database, Layers } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { SKILL_CATEGORIES, SkillCategory } from "@/data/skills";

function getCategoryIcon(name: SkillCategory["iconName"]) {
  switch (name) {
    case "code":
      return <Code2 className="size-4 text-violet-400" aria-hidden="true" />;
    case "layers":
      return <Layers className="size-4 text-blue-400" aria-hidden="true" />;
    case "brain":
      return <BrainCircuit className="size-4 text-violet-400" aria-hidden="true" />;
    case "chart":
      return <BarChart3 className="size-4 text-blue-400" aria-hidden="true" />;
    case "database":
      return <Database className="size-4 text-indigo-400" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
            02 · Technical Toolbox
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Languages, frameworks, AI &amp; analytics stack
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Core technologies applied across my full-stack applications, AI assistants, hackathon prototypes, and data analytics projects.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.04}
              className="flex flex-col rounded-xl border border-white/10 bg-[#0b0e17] p-6 transition-colors hover:border-violet-500/35"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                  {getCategoryIcon(category.iconName)}
                </span>
                <h3 className="text-base font-semibold text-zinc-100">{category.title}</h3>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {category.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-violet-400/40 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
