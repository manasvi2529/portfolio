export interface TimelineItem {
  id: string;
  period: string;
  type: "Education" | "Training Program" | "Virtual Simulation";
  title: string;
  organization: string;
  subtitle?: string;
  points: string[];
  badge?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: "Hackathon" | "Certification" | "Community" | "Training" | "Open Source";
  issuer: string;
  date: string;
  highlight: string;
  description: string;
  projectSlug?: string;
  externalUrl?: string;
  externalLabel?: string;
  certificateNote?: string;
}

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: "triple-one-training",
    period: "5 Aug – 5 Sep 2026",
    type: "Training Program",
    title: "Data Science Training",
    organization: "Triple One Solutions",
    subtitle: "Structured Technical Training Program",
    badge: "IIT Bombay Mood Indigo Branding",
    points: [
      "Completed a structured one-month Data Science training program covering practical data cleaning, exploratory workflows, and applied analytics.",
      "Awarded a training completion certificate featuring IIT Bombay Mood Indigo branding."
    ]
  },
  {
    id: "forage-simulations",
    period: "2026",
    type: "Virtual Simulation",
    title: "Industry Data & Analytics Virtual Experience Programs",
    organization: "Forage",
    subtitle: "Self-Paced Virtual Job Simulations",
    badge: "Virtual Job Simulations",
    points: [
      "British Airways — Data Science: Completed applied data science virtual job simulation tasks.",
      "Tata — GenAI Powered Data Analytics: Explored generative AI workflows applied to business data analytics.",
      "Deloitte — Data Analytics Job Simulation: Practiced structured data analytics workflows and communicating business insights."
    ]
  },
  {
    id: "jssate-education",
    period: "2024 – Expected 2028",
    type: "Education",
    title: "B.Tech in Computer Science & Data Science",
    organization: "JSS Academy of Technical Education, Noida",
    subtitle: "Third-Year Undergraduate (Pursuing)",
    badge: "Class of 2028",
    points: [
      "Pursuing core computer science coursework alongside specialized data science, algorithms, databases, and machine learning foundations.",
      "Applying classroom foundations across hackathons, full-stack AI web platforms, and Power BI analytics projects."
    ]
  }
];

export const ACHIEVEMENTS_AND_CERTS: AchievementItem[] = [
  {
    id: "inout-hacks",
    title: "INOUT HACKS — Top 10",
    category: "Hackathon",
    issuer: "JSS Academy of Technical Education, Noida",
    date: "April 2026 · 36-Hour Hackathon",
    highlight: "Top 10 Placement",
    description:
      "Placed in the Top 10 out of competing teams by building Swasthya AI, a community disease-outbreak intelligence prototype combining FastAPI, SQLite, DBSCAN geospatial clustering, and an interactive Leaflet outbreak map.",
    projectSlug: "swasthya-ai"
  },
  {
    id: "nasscom-eda",
    title: "Exploratory Data Analysis Certification",
    category: "Certification",
    issuer: "NASSCOM FutureSkills Prime / IT-ITeS SSC",
    date: "August 2026",
    highlight: "Gold Category · 75% Score",
    description:
      "Earned Gold Category distinction in Exploratory Data Analysis with a 75% assessment score, validating practical data inspection, distribution analysis, and insight generation.",
    certificateNote: "Verified on NASSCOM FutureSkills Prime (Aug 2026)"
  },
  {
    id: "triple-one-cert",
    title: "Data Science Training Certificate",
    category: "Training",
    issuer: "Triple One Solutions",
    date: "5 Aug – 5 Sep 2026",
    highlight: "IIT Bombay Mood Indigo Branding",
    description:
      "Completed a structured 1-month Data Science training program covering practical data workflows and earned a training completion certificate featuring IIT Bombay Mood Indigo branding.",
    certificateNote: "Structured Data Science Training Program"
  },
  {
    id: "forage-certs",
    title: "Industry Virtual Job Simulations",
    category: "Certification",
    issuer: "Forage (British Airways · Tata · Deloitte)",
    date: "2026",
    highlight: "3 Virtual Programs",
    description:
      "Completed self-paced industry virtual experience programs across British Airways (Data Science), Tata (GenAI Powered Data Analytics), and Deloitte (Data Analytics Job Simulation).",
    certificateNote: "Verified Virtual Experience Simulations"
  },
  {
    id: "github-shipping",
    title: "Open-Source AI & Analytics Builds",
    category: "Open Source",
    issuer: "GitHub · Manasvi2529",
    date: "Apr – Dec 2026",
    highlight: "7 Curated Builds · 132 Passing Tests",
    description:
      "Built and published 7 original repositories spanning ProblemPilot 2.0 (Vercel frontend + FastAPI backend with 132 verified pytest checks), MediMind AI, CareerCopilot AI 2.0, YouTube RAG, Swasthya AI, and Power BI dashboards.",
    externalUrl: "https://github.com/Manasvi2529",
    externalLabel: "Inspect Repositories on GitHub"
  },
  {
    id: "additional-hackathons",
    title: "Inter-College & Community Hackathons",
    category: "Community",
    issuer: "Inter-College & Developer Communities",
    date: "2025 – 2026",
    highlight: "Team Collaboration",
    description:
      "Participated across multiple inter-college and community hackathons, collaborating in engineering teams to scope problems rapidly and build functional AI and full-stack prototypes."
  }
];
