import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";

const FOOTER_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Contact", href: "/#contact" }
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#06070c] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-100">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-zinc-500">
            B.Tech Computer Science &amp; Data Science · JSS Academy of Technical Education, Noida
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4 lg:border-t-0 lg:pt-0">
          <div className="flex items-center gap-3.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition-colors hover:text-violet-300"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition-colors hover:text-blue-300"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          </div>
          <p className="font-mono text-xs text-zinc-500">
            &copy; {year} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
