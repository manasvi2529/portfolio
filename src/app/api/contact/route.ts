import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silent discard for spam bots filling hidden honeypot input
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out."
    });
  }

  const name = sanitizeString(body.name, 120);
  const email = sanitizeString(body.email, 160);
  const subject = sanitizeString(body.subject, 180) || "Portfolio Inquiry";
  const message = sanitizeString(body.message, 4000);

  const errors: Record<string, string> = {};
  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (message.length < 10) {
    errors.message = "Please include a message of at least 10 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
  const resendKey = process.env.RESEND_API_KEY;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (resendKey) {
    try {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
        })
      });

      if (!res.ok) {
        await res.text().catch(() => "");
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message: `Email service returned an error (${res.status}). You can email ${toEmail} directly.`
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message: "Message sent successfully! Manasvi will respond soon."
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_ERROR",
          message: `Could not connect to the email provider. Please reach out directly at ${toEmail}.`
        },
        { status: 502 }
      );
    }
  }

  if (web3FormsKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message
        })
      });

      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message: json.message || `Email delivery failed. Please email ${toEmail} directly.`
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "web3forms",
        message: "Message sent successfully! Manasvi will respond soon."
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_ERROR",
          message: `Could not reach email service. Please reach out directly at ${toEmail}.`
        },
        { status: 502 }
      );
    }
  }

  const mailtoParams = new URLSearchParams({
    subject: `[Portfolio] ${subject} — ${name}`,
    body: `Hi Manasvi,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
  });

  return NextResponse.json(
    {
      ok: false,
      code: "NOT_CONFIGURED",
      message:
        "Server email delivery is not configured yet (set RESEND_API_KEY or WEB3FORMS_ACCESS_KEY in environment variables). Use the direct email action below to send immediately.",
      mailtoUrl: `mailto:${toEmail}?${mailtoParams.toString()}`
    },
    { status: 503 }
  );
}
