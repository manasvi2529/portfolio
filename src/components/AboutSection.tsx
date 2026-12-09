import React from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { PROFILE } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
            01 · About Me
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Engineering software grounded in data and practical AI
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <Reveal delay={0.05} className="space-y-4 text-base leading-relaxed text-zinc-300">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="pt-2">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Target Opportunities
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {PROFILE.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-white/10 bg-[#0c0f18] px-5 py-4 transition-colors hover:border-violet-500/35"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {fact.label}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{fact.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
