"use client";

import React, { FormEvent, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { Reveal } from "@/components/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: ""
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | "fallback" | null>(null);
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      errs.message = "Please enter a message of at least 10 characters.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setStatusType(null);
    setMailtoFallback(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        errors?: Record<string, string>;
        mailtoUrl?: string;
      };

      if (res.ok && data.ok) {
        setStatusType("success");
        setStatusMessage(data.message || "Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
        setFieldErrors({});
      } else if (data.code === "NOT_CONFIGURED" && data.mailtoUrl) {
        setStatusType("fallback");
        setStatusMessage(
          data.message ||
            `Server email credentials are not configured yet. Click below to send directly to ${PROFILE.email}.`
        );
        setMailtoFallback(data.mailtoUrl);
      } else {
        setStatusType("error");
        if (data.errors) setFieldErrors(data.errors);
        setStatusMessage(
          data.message || `Could not send message. Please email ${PROFILE.email} directly.`
        );
      }
    } catch {
      setStatusType("error");
      setStatusMessage(
        `Network error while sending message. Please reach out directly at ${PROFILE.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-400">
            07 · Get In Touch
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Open to Software Developer, AI/ML, Data Science, Data Analyst, and Business Analyst internship opportunities and collaborative engineering builds.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-[#0b0e17] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                    <Mail className="size-4 text-violet-400" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-zinc-100 hover:text-violet-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="size-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0e17] p-5 transition-colors hover:border-blue-500/40"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                <LinkedinIcon className="size-4 text-blue-400" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  LinkedIn
                </p>
                <p className="text-sm font-medium text-zinc-100">
                  linkedin.com/in/manasvi-bhargava-3a3992403
                </p>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0e17] p-5 transition-colors hover:border-violet-500/40"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                <GithubIcon className="size-4 text-violet-400" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  GitHub
                </p>
                <p className="text-sm font-medium text-zinc-100">github.com/Manasvi2529</p>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0e17] p-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                <MapPin className="size-4 text-indigo-400" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Location
                </p>
                <p className="text-sm font-medium text-zinc-100">{PROFILE.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="rounded-xl border border-white/10 bg-[#0b0e17] p-6 sm:p-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: "" });
                    }}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07090f] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: "" });
                    }}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07090f] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                  Subject <span className="text-zinc-500">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship opportunity / Project collaboration"
                  className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07090f] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: "" });
                  }}
                  placeholder="Share role details, project context, or a question..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-white/12 bg-[#07090f] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    statusType === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : statusType === "fallback"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-100"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {statusType === "success" ? (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    )}
                    <div className="space-y-2">
                      <p>{statusMessage}</p>
                      {mailtoFallback && (
                        <a
                          href={mailtoFallback}
                          className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 font-medium text-amber-100 transition-colors hover:bg-amber-500/25"
                        >
                          <Mail className="size-3.5" />
                          Send via Email Client
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-mono text-[11px] text-zinc-500">
                  Direct inbox: {PROFILE.email}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:from-violet-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
