import React from "react";
import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck, Code2, Laptop, Trophy, Users } from "lucide-react";
import { ACHIEVEMENTS_AND_CERTS, AchievementItem } from "@/data/experience";
import { Reveal } from "@/components/MotionPrimitives";

function getAchievementIcon(category: AchievementItem["category"]) {
  switch (category) {
    case "Hackathon":
      return <Trophy className="size-4 text-amber-300" aria-hidden="true" />;
    case "Certification":
      return <BadgeCheck className="size-4 text-violet-400" aria-hidden="true" />;
    case "Training":
      return <Laptop className="size-4 text-indigo-300" aria-hidden="true" />;
    case "Open Source":
      return <Code2 className="size-4 text-emerald-400" aria-hidden="true" />;
    case "Community":
      return <Users className="size-4 text-blue-400" aria-hidden="true" />;
  }
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="border-b border-white/[0.07] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
            06 · Recognition &amp; Credentials
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Hackathons &amp; Certifications
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Verified hackathon placements, certifications, structured training credentials, and public GitHub engineering milestones.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ACHIEVEMENTS_AND_CERTS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0e17] p-6 transition-colors hover:border-violet-500/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                    {getAchievementIcon(item.category)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-200">
                    <Award className="size-3" aria-hidden="true" />
                    {item.highlight}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-zinc-50">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-blue-300">{item.issuer}</p>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{item.date}</p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>

              {(item.projectSlug || item.externalUrl || item.certificateNote) && (
                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  {item.projectSlug ? (
                    <Link
                      href={`/projects/${item.projectSlug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
                    >
                      View Swasthya AI Case Study
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  ) : item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
                    >
                      {item.externalLabel || "View Verification"}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="font-mono text-[11px] text-zinc-400">
                      {item.certificateNote}
                    </p>
                  )}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
