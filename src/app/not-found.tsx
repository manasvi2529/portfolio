import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#07080d] px-6 text-center text-zinc-100">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-zinc-400">
        The requested portfolio page could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-200 hover:border-violet-400/50"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Return Home
      </Link>
    </main>
  );
}
