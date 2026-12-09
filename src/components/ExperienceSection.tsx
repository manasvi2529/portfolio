import React from "react";
import { Briefcase, GraduationCap, Laptop } from "lucide-react";
import { EXPERIENCE_TIMELINE, TimelineItem } from "@/data/experience";
import { Reveal } from "@/components/MotionPrimitives";

function getTimelineIcon(type: TimelineItem["type"]) {
  switch (type) {
    case "Training Program":
      return <Laptop className="size-4 text-violet-400" aria-hidden="true" />;
    case "Virtual Simulation":
      return <Briefcase className="size-4 text-blue-400" aria-hidden="true" />;
    case "Education":
      return <GraduationCap className="size-4 text-indigo-400" aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
            05 · Education &amp; Training
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Academic Background, Technical Training &amp; Virtual Programs
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Structured data science training, industry virtual job simulations, and ongoing undergraduate Computer Science &amp; Data Science coursework.
          </p>
        </Reveal>

        <div className="relative mt-10 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-white/10 sm:before:left-[19px]">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className="relative pl-11 sm:pl-14"
            >
              <span className="absolute top-5 left-0 flex size-8 items-center justify-center rounded-lg border border-white/15 bg-[#0c0f18] sm:size-10">
                {getTimelineIcon(item.type)}
              </span>

              <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-5 transition-colors hover:border-violet-500/35 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-300">
                      {item.type}
                    </span>
                    {item.badge && (
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-zinc-400">{item.period}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-zinc-50">{item.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-blue-300">{item.organization}</p>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs text-zinc-500">{item.subtitle}</p>
                )}

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-400/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
