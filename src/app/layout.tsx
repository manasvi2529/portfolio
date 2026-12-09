import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manasvi-bhargava.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — Software Developer | AI & Data Science Portfolio`,
    template: `%s | ${PROFILE.name}`
  },
  description:
    "Portfolio of Manasvi Bhargava, Third-Year B.Tech Computer Science & Data Science student at JSS Academy of Technical Education, Noida. Full-stack AI engineering (FastAPI, Next.js, React), multilingual voice AI, RAG systems, and Power BI analytics.",
  keywords: [
    "Manasvi Bhargava",
    "Software Developer Intern",
    "AI ML Portfolio",
    "Data Science Portfolio",
    "Data Analyst Portfolio",
    "JSSATE Noida",
    "FastAPI",
    "Next.js",
    "Python",
    "Power BI"
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — Software Developer | AI & Data Science`,
    description:
      "Third-year B.Tech CS & Data Science undergraduate building full-stack AI applications, voice assistants, and data analytics solutions.",
    images: [
      {
        url: "/images/manasvi-portrait.jpg",
        width: 800,
        height: 1000,
        alt: "Manasvi Bhargava"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Software Developer | AI & Data Science`,
    description:
      "Full-stack AI engineering, machine learning, RAG systems, and data analytics portfolio of Manasvi Bhargava.",
    images: ["/images/manasvi-portrait.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: siteUrl,
    email: `mailto:${PROFILE.email}`,
    jobTitle: PROFILE.fullRoleTitle,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.college
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN"
    },
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl]
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="min-h-screen bg-[#07080d] text-zinc-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
