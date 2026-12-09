"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin, GraduationCap } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const }
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/12 via-indigo-500/10 to-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14 lg:px-8">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400"
          >
            {PROFILE.shortTitle}
          </motion.p>

          <motion.h1
            {...fadeUp(0.06)}
            className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.4rem]"
          >
            {PROFILE.headline}
          </motion.h1>

          <motion.div
            {...fadeUp(0.12)}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-300"
          >
            <span className="font-medium text-white">{PROFILE.name}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <GraduationCap className="size-4 text-blue-400" aria-hidden="true" />
              {PROFILE.college}
            </span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <MapPin className="size-3.5 text-violet-400" aria-hidden="true" />
              Noida, India
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:from-violet-500 hover:to-blue-500"
            >
              View Projects
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>

            <a
              href={PROFILE.resumePath}
              download="Manasvi_Bhargava_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-400/50 hover:bg-white/[0.06]"
            >
              <Download className="size-4 text-violet-400" aria-hidden="true" />
              Download Resume
            </a>

            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
            >
              Contact Me
            </Link>
          </motion.div>

          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6"
          >
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-violet-300"
              >
                <GithubIcon className="size-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-blue-300"
              >
                <LinkedinIcon className="size-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">{PROFILE.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...fadeUp(0.18)}
          className="mx-auto w-full max-w-[350px] lg:ml-auto lg:mr-0"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-tr from-violet-500/15 via-blue-500/10 to-transparent blur-xl"
            />
            <div className="glass-panel overflow-hidden rounded-xl border border-white/12 shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-violet-400/80" />
                  <span className="size-2 rounded-full bg-blue-400/80" />
                  <span className="ml-1.5 font-mono text-[11px] text-zinc-400">
                    manasvi.profile
                  </span>
                </div>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300 border border-emerald-500/25">
                  Open to Internships
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0c0e17]">
                <Image
                  src={PROFILE.profileImagePath}
                  alt="Portrait photograph of Manasvi Bhargava"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 350px"
                  className="object-cover object-[50%_15%]"
                />
              </div>

              <div className="space-y-2 border-t border-white/[0.08] px-4 py-3.5 font-mono text-xs">
                <div className="flex items-center justify-between text-zinc-300">
                  <span className="text-zinc-500">program</span>
                  <span>B.Tech CS &amp; Data Science</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span className="text-zinc-500">graduation</span>
                  <span>Expected 2028 (3rd Year)</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span className="text-zinc-500">focus</span>
                  <span className="text-violet-300">Full-Stack · AI · Data</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
