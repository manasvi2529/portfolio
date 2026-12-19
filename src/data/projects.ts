export type ProjectCategory = "Full-Stack & AI" | "AI & Voice / RAG" | "Data & BI";

export interface ProjectItem {
  slug: string;
  repoName: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  statusBadge: string;
  achievementBadge?: string;
  shortDescription: string;
  problemStatement: string;
  solutionSummary: string;
  implementationDetails: string[];
  challengesAndTradeoffs: string[];
  features: string[];
  technologies: string[];
  primaryLanguage: string;
  repoUrl: string;
  liveDemoUrl: string | null;
  liveDemoLabel?: string;
  liveDemoNote?: string;
  screenshotPath?: string;
  screenshotAlt?: string;
  screenshotLabel?: string;
  screenshotBadge?: string;
  previewType:
    | "problempilot"
    | "swasthya"
    | "medimind"
    | "careercopilot2"
    | "youtuberag"
    | "vidscope"
    | "orbit"
    | "screenshot"
    | "bi-image";
  pipelineSteps: string[];
  fallbackUpdatedAt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "vidscope-ai",
    repoName: "vidscope-ai",
    title: "VidScope AI",
    subtitle: "Multi-Video AI Research Platform with Hybrid Retrieval & Knowledge Graphs",
    category: "AI & Voice / RAG",
    featured: true,
    statusBadge: "Streamlit App · Neon pgvector",
    shortDescription:
      "Multi-video AI research platform using RAG, hybrid FTS + pgvector retrieval, evidence-grounded answers with strict timestamped citations, contradiction detection, and knowledge graphs.",
    problemStatement:
      "Conventional single-document RAG pipelines strip timestamps and source URLs, mix unrelated video workspaces, and fail on short subtitle cues or cross-creator contradictions.",
    solutionSummary:
      "Built a Streamlit and Neon PostgreSQL 18 + pgvector platform that ingests timestamped YouTube transcripts, runs relaxed FTS + cosine HNSW Reciprocal Rank Fusion retrieval, enforces E1..En database citation provenance, and persists workspace-scoped knowledge graphs and evaluation benchmarks.",
    implementationDetails: [
      "Implemented workspace-isolated transcript ingestion (YouTube URL parsing plus .srt/.vtt/.txt/.json upload fallback) backed by Neon PostgreSQL 18, SQLAlchemy 2.0, and Alembic migrations (0001–0004).",
      "Built hybrid multi-video retrieval pairing 1536d L2-normalized gemini-embedding-001 pgvector HNSW search with relaxed quorum/IDF/bigram PostgreSQL GIN FTS and Reciprocal Rank Fusion (fuse_rrf) + SQL ROW_NUMBER() batching.",
      "Developed provenance-locked Q&A (CitationValidator, SufficiencyEvaluator, ContradictionDetector) plus normalized knowledge graph tables and Markdown/XSS-escaped HTML Research Studio brief export.",
      "Created an offline-deterministic evaluation runner over SHA-256 checksummed v1.1.0/v2.0.0 gold datasets, raising vidscope_gold_v1 Keyword MRR from 0.0000 to 0.8472 and achieving 0.8039 Hybrid MRR on vidscope_gold_v2, backed by 240 non-integration pytest tests."
    ],
    challengesAndTradeoffs: [
      "Respects Gemini Free Tier embedding and generation limits (100 RPM / 1,000 RPD) via resumable backfill and LRU query embedding caching.",
      "Handles hosted datacenter YouTube caption blocks (RequestBlocked) by supporting clean .srt/.vtt/.txt/.json transcript uploads."
    ],
    features: [
      "Evidence Trail lineage (Video -> Transcript Segment -> Claim -> Evidence -> Finding)",
      "Hybrid pgvector HNSW + PostgreSQL GIN full-text search with RRF",
      "Evidence-grounded Q&A with strict E1..En citation checks & abstention",
      "Contradiction analysis & workspace-isolated Knowledge Map",
      "Research Studio briefs with Markdown & XSS-safe HTML export",
      "Deterministic v1.1.0 / v2.0.0 RAG Evaluation Center"
    ],
    technologies: [
      "Python",
      "Streamlit",
      "PostgreSQL",
      "pgvector",
      "SQLAlchemy",
      "Alembic",
      "Google Gemini API",
      "Pydantic",
      "Docker"
    ],
    primaryLanguage: "Python",
    repoUrl: "https://github.com/manasvi2529/vidscope-ai",
    liveDemoUrl: "https://vidscope-ai-8okwgdhhtnaztdshbappjhh.streamlit.app/",
    liveDemoLabel: "Open Streamlit App",
    liveDemoNote:
      "Hosted on Streamlit Community Cloud with Neon PostgreSQL + pgvector and Gemini API (supports .srt/.vtt/.txt/.json upload fallback).",
    screenshotPath: "/images/projects/vidscope-ai.png",
    screenshotAlt:
      "VidScope AI Intelligence Home workspace showing pgvector segment indexing, Evidence Explorer, Knowledge Map, and Research Studio",
    screenshotLabel: "Live Workspace Capture",
    screenshotBadge: "Neon pgvector + Streamlit",
    previewType: "screenshot",
    pipelineSteps: [
      "YouTube / Upload",
      "Neon pgvector",
      "Hybrid RRF",
      "Cited Q&A",
      "Knowledge Graph"
    ],
    fallbackUpdatedAt: "2026-12-15T18:03:38Z"
  },
  {
    slug: "orbit-ai",
    repoName: "orbit-ai",
    title: "Orbit AI",
    subtitle: "Workflow Intelligence & Autonomous Multi-Agent Execution Platform",
    category: "Full-Stack & AI",
    featured: true,
    statusBadge: "Full-Stack · Locally Verified",
    shortDescription:
      "Workflow intelligence platform converting objectives into validated task DAGs, executing tasks via specialized agents and sandboxed tools with distributed Celery/Redis dispatch, human approvals, reliability scoring, and Markdown/PDF reports.",
    problemStatement:
      "Multi-step AI workflows often fail silently without DAG validation, durable task dispatch, lease recovery, human approval checkpoints, or verifiable claim-to-evidence reliability checks.",
    solutionSummary:
      "Built a FastAPI and Next.js App Router (React Flow + Recharts) platform that compiles goals into Pydantic-validated task DAGs, executes tasks across specialized agents and sandboxed tools via local or Redis/Celery workers, enforces approvals, and generates evidence-linked Markdown/PDF reports.",
    implementationDetails: [
      "Built a Next.js 15 App Router + TypeScript + React Flow + Recharts frontend (18 routes) paired with a FastAPI (/api/v1) backend, SQLAlchemy + Alembic migrations (0001–0006), and Argon2 + JWT workspace-isolated auth.",
      "Implemented specialized agents (PlannerAgent, ResearchAgent, AnalystAgent, ExecutorAgent, WriterAgent, VerificationAgent) with SSRF-hardened web_research, path-scoped file_analysis, AST-bounded python_calc, read-only db_query, and ApprovalRequest gates.",
      "Engineered distributed execution via DurableDispatcher transactional outbox, atomic ExecutionLease ownership, RecoveryService, Redis Pub/Sub event streaming, and fpdf2 Markdown/PDF Report Studio.",
      "Added deterministic reliability scoring (orbit-quality-v1.0), ClaimEvidenceLink attribution, ContradictionDetector, FailureDiagnosisEngine, AdaptiveReplanningEngine, and verified 63 backend unit tests + 11 Playwright Chromium E2E specs."
    ],
    challengesAndTradeoffs: [
      "Local Windows validation runs with ORBIT_EXECUTION_BACKEND=local and SQLite; live Neon PostgreSQL, managed Redis, and Linux Celery worker execution are prepared in Docker/CI for cloud staging.",
      "When LLM_PROVIDER=demo or WEB_RESEARCH_MODE=demo, generated plans and sample research fixtures are explicitly marked as deterministic demonstration data."
    ],
    features: [
      "Validated task DAG planning with interactive React Flow builder",
      "Specialized multi-agent execution & SSRF/AST-hardened tool sandbox",
      "Durable transactional outbox & Redis/Celery lease recovery",
      "Human ApprovalRequest checkpoints & WebSocket/PubSub event hub",
      "Deterministic reliability scoring, contradiction detection & adaptive replanning",
      "Evidence-backed Markdown & PDF Report Studio + Analytics Center"
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Celery",
      "SQLAlchemy",
      "Playwright",
      "Docker"
    ],
    primaryLanguage: "Python",
    repoUrl: "https://github.com/manasvi2529/orbit-ai",
    liveDemoUrl: null,
    liveDemoNote:
      "Locally verified repository (remote https://github.com/manasvi2529/orbit-ai.git is private or pending public push; cloud staging deployment is not yet live).",
    // TODO: Drop public/images/projects/orbit-ai.png and set screenshotPath + previewType: "screenshot" when a UI capture is available.
    previewType: "orbit",
    pipelineSteps: [
      "Objective -> DAG",
      "Agent Sandbox",
      "Outbox / Celery",
      "Approval Gate",
      "Verify & Report"
    ],
    fallbackUpdatedAt: "2026-12-19T05:37:22Z"
  },
  {
    slug: "problempilot-ai",
    repoName: "ProblemPilot2.0",
    title: "ProblemPilot AI",
    subtitle: "AI-Powered Problem Discovery & Project Generation Platform",
    category: "Full-Stack & AI",
    featured: true,
    statusBadge: "Full-Stack · Vercel UI Live",
    shortDescription:
      "An end-to-end AI platform that turns natural-language prompts into multi-platform researched problem opportunities, system blueprints, isolated codebases, and cloud deployments.",
    problemStatement:
      "Builders often jump straight into coding without validating real user pain points or structuring architectures, testing, and secure deployment workflows.",
    solutionSummary:
      "Built a full-stack Next.js 14 and FastAPI platform combining live forum research (HackerNews, Reddit, Dev.to), 3-pillar opportunity scoring, AI blueprint generation, sandboxed code synthesis, human-in-the-loop approval gates, and GitHub/Vercel publishing.",
    implementationDetails: [
      "Architected a Next.js 14 App Router + TypeScript + Tailwind CSS frontend (web/, 14 routes) communicating with an async FastAPI backend backed by SQLAlchemy and Alembic migrations (SQLite & PostgreSQL/asyncpg).",
      "Implemented single-use SHA-256 parameter-bound approval tokens (approval_engine.py) across Autonomous, Hybrid, and Guided operating modes so external actions like GitHub pushes or deployments require explicit user sign-off.",
      "Built isolated sandbox workspace generation (workspace_builder.py), live code preview & auto-repair endpoints, Fernet/AES-256 encrypted GitHub OAuth publishing, and Vercel deployment tracking.",
      "Verified backend reliability with a unified pytest suite documented in FINAL_COMPLETION_REPORT.md (132 passed, 0 failed, 3 environment-skipped external search tests)."
    ],
    challengesAndTradeoffs: [
      "Fixed OpenRouter HTTP 402 credit-reservation errors by explicitly bounding max_tokens and adding granular billing/rate-limit error classification without destructive retries.",
      "Prevented hybrid/guided mode approval bypasses by enforcing server-side single-use consumption checks and truthful fallback flags when deterministic templates run instead of LLM generation.",
      "Frontend is deployed live on Vercel while full backend workflows (live scraping, database persistence, Docker sandboxes) require hosted FastAPI + environment keys."
    ],
    features: [
      "One-prompt intent extraction & multi-platform problem discovery",
      "3-factor scoring (Demand, Technical Feasibility, Differentiation)",
      "Structured JSON blueprints & milestone checklists",
      "Isolated sandbox workspace synthesis & live file editor",
      "Single-use SHA-256 bound human approval gates",
      "Encrypted GitHub OAuth repo publishing & Vercel deploy flow"
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "TypeScript",
      "SQLite",
      "PostgreSQL",
      "LLM Integration",
      "Docker"
    ],
    primaryLanguage: "Python",
    repoUrl: "https://github.com/Manasvi2529/ProblemPilot2.0",
    liveDemoUrl: "https://problem-pilot2-0.vercel.app",
    liveDemoLabel: "Live Frontend (Vercel)",
    liveDemoNote:
      "Next.js interface is live on Vercel; full AI discovery, database, and workspace execution require the FastAPI backend configured with API keys.",
    previewType: "problempilot",
    pipelineSteps: ["Prompt Intent", "Live Research", "AI Blueprint", "Approval Gate", "Code & Deploy"],
    fallbackUpdatedAt: "2026-12-08T08:16:17Z"
  },
  {
    slug: "swasthya-ai",
    repoName: "swastya_ai",
    title: "Swasthya AI",
    subtitle: "Community Disease-Outbreak Intelligence & Geospatial Clustering",
    category: "Full-Stack & AI",
    featured: true,
    achievementBadge: "INOUT HACKS — Top 10",
    statusBadge: "Hackathon Top 10 · Prototype",
    shortDescription:
      "Community health and water-borne disease surveillance prototype built in 36 hours at INOUT HACKS—using DBSCAN spatial clustering, risk alerts, and an interactive Leaflet outbreak map.",
    problemStatement:
      "Localized water-borne and seasonal disease spikes often go unnoticed until hospitals are overwhelmed because scattered symptom reports lack spatial clustering and community validation.",
    solutionSummary:
      "Created a FastAPI + React outbreak intelligence dashboard that collects symptom & coordinate reports into SQLite, detects spatial disease clusters using scikit-learn DBSCAN, raises High/Medium/Low risk alerts, and maps hotspots with nearby hospitals.",
    implementationDetails: [
      "Implemented FastAPI REST endpoints (/submit, /get-data, /clusters, /alert, /vote, /hospitals) persisted via SQLite (epiguard.db).",
      "Applied per-disease scikit-learn DBSCAN clustering (eps=0.02, min_samples=2) in backend/cluster.py to compute cluster centroids, cluster sizes, and risk tiers (High >= 10, Medium >= 5, Low < 5).",
      "Built React dashboard components including an interactive Leaflet outbreak + heatmap toggle (Map.js), symptom submission with browser geolocation (Prediction.js), community validation voting (Voting.js), and nearest-hospital distance lookup (Hospitals.js).",
      "Included both a rule-based symptom triage helper (model.py) for Cholera, Flu, Viral Infection, and Typhoid and a MultinomialNB model training script (train_model.py)."
    ],
    challengesAndTradeoffs: [
      "Built under 36-hour hackathon time constraints: core clustering, map visualization, hospital proximity sorting, and community voting work locally with FastAPI + SQLite, while the /stats summary endpoint and a few UI helper stubs remain prototype-stage.",
      "Tuning DBSCAN eps and minimum sample thresholds to avoid false outbreak flags on sparse community submissions while surfacing genuine local clusters."
    ],
    features: [
      "Symptom & geolocation case submission API",
      "Per-disease DBSCAN geospatial clustering & risk classification",
      "Interactive Leaflet outbreak circles & heatmap mode",
      "Community symptom validation & severity breakdown voting",
      "Nearest hospital distance ranking & map directions"
    ],
    technologies: ["Python", "FastAPI", "React", "DBSCAN", "Scikit-learn", "SQLite", "Pandas", "NumPy", "Leaflet"],
    primaryLanguage: "JavaScript",
    repoUrl: "https://github.com/Manasvi2529/swastya_ai",
    liveDemoUrl: null,
    liveDemoNote: "Hackathon full-stack prototype (run locally via FastAPI + React; not publicly deployed).",
    previewType: "swasthya",
    pipelineSteps: ["Symptom + GPS", "SQLite Store", "DBSCAN Cluster", "Risk Threshold", "Leaflet Map"],
    fallbackUpdatedAt: "2026-04-25T05:03:40Z"
  },
  {
    slug: "medimind-ai",
    repoName: "MediMind-AI",
    title: "MediMind AI",
    subtitle: "Multilingual AI Health Voice Assistant (10 Indian Languages)",
    category: "AI & Voice / RAG",
    featured: true,
    statusBadge: "Streamlit App · Voice + Text",
    shortDescription:
      "A multilingual healthcare guidance assistant supporting 10 Indian languages with speech-to-text, text-to-speech, emergency red-flag detection, and medicine/facility discovery.",
    problemStatement:
      "Patients and families across India often face language and literacy barriers when seeking clear, immediate basic health guidance or emergency triage numbers.",
    solutionSummary:
      "Developed a modular Streamlit voice-and-text healthcare assistant supporting 10 Indian languages, pairing Google SpeechRecognition and gTTS audio responses with OpenRouter LLM guidance, offline symptom fallback, and urgent red-flag safety checks.",
    implementationDetails: [
      "Configured 10 Indian language pairs in medimind/voice.py (Hindi, English India, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Punjabi, Malayalam) mapping speech-recognition locales to gTTS MP3 audio synthesis.",
      "Implemented regex-based critical emergency red-flag detection (medimind/safety.py) in English and Hindi for chest pain, breathing distress, stroke signs, bleeding, and self-harm, immediately surfacing 112 / 108 emergency guidance.",
      "Connected OpenRouter chat completions with plain-language voice-friendly prompt constraints and an offline rule/knowledge fallback (medimind/knowledge.py) when no API key is configured.",
      "Added structured tabs for Medicine & Store Finder (pharmacies.py), Emergency Beds & Blood Banks (facilities.py), Symptom Checker, and Vitals & First Aid."
    ],
    challengesAndTradeoffs: [
      "Keeping LLM outputs concise (<80 words, zero markdown artifacts) so gTTS produces natural spoken audio across regional languages.",
      "Ensuring responsible medical boundaries: explicitly avoiding diagnosis or prescription dosages and prioritizing offline fallback + 112/108 safety escalation."
    ],
    features: [
      "Voice input & MP3 voice output in 10 Indian languages",
      "Bilingual emergency red-flag safety detection (112 / 108 alerts)",
      "OpenRouter LLM guidance with offline symptom fallback",
      "Medicine & pharmacy finder modules",
      "Emergency hospital beds & blood bank lookup tabs"
    ],
    technologies: ["Python", "Streamlit", "SpeechRecognition", "gTTS", "OpenRouter API", "NLP"],
    primaryLanguage: "Python",
    repoUrl: "https://github.com/Manasvi2529/MediMind-AI",
    liveDemoUrl: "https://medimind-ai-nk6qxuejc5x8udbmqrtn53.streamlit.app/",
    liveDemoLabel: "Open Streamlit App",
    liveDemoNote: "Hosted on Streamlit Community Cloud (may prompt wake-up if idle).",
    previewType: "medimind",
    pipelineSteps: ["Voice / Text (10 Langs)", "Safety Check", "OpenRouter / Fallback", "gTTS Audio", "Care Modules"],
    fallbackUpdatedAt: "2026-10-27T07:10:09Z"
  },
  {
    slug: "careercopilot-ai-2",
    repoName: "CareerCopilot-AI-2.0",
    title: "CareerCopilot AI 2.0",
    subtitle: "AI Resume Analyzer, ATS Scorer & Career Intelligence Platform",
    category: "AI & Voice / RAG",
    featured: true,
    statusBadge: "Streamlit App · OpenRouter",
    shortDescription:
      "An AI-assisted career preparation suite featuring PDF resume parsing, ATS-style scoring, skill-gap diagnostics, resume rewriting, roadmaps, and interactive interview coaching.",
    problemStatement:
      "Students and early-career engineers struggle to evaluate how well their resumes align with specific tech roles and where targeted skill gaps hold back applications.",
    solutionSummary:
      "Built a multi-module Streamlit web application combining deterministic PDF extraction and role-skill matching with OpenRouter-powered resume rewriting, career roadmaps, interview question generation, and a context-aware career chatbot.",
    implementationDetails: [
      "Implemented resilient PDF resume text extraction in resume_parser.py using pdfplumber with PyPDF2 and raw fallback parsing.",
      "Engineered role taxonomies across Data Analytics, Data Science, Full Stack, Backend, Frontend, ML Engineering, DevOps, Cloud, and Cybersecurity.",
      "Built interactive Streamlit modules for ATS-style score breakdowns, job-description comparison, bullet-point & full-resume rewrites, salary & career roadmaps, and a 3-tab Interview Prep coach (Question Bank, AI Generator, Answer Coach)."
    ],
    challengesAndTradeoffs: [
      "Clearly framing ATS scoring as an application-level heuristic estimate rather than a guarantee of employer ATS behavior.",
      "Keeping user credentials private by accepting OpenRouter API keys via password-masked session inputs without persisting secrets in source control."
    ],
    features: [
      "PDF resume parsing with multi-library fallback",
      "ATS-style score breakdown & job-description matching",
      "Skill-gap analysis across CS & Data tracks",
      "AI-assisted bullet & full-resume rewriting",
      "Personalized career roadmap, salary insights & interview coach"
    ],
    technologies: ["Python", "Streamlit", "OpenRouter API", "pdfplumber", "PyPDF2"],
    primaryLanguage: "Python",
    repoUrl: "https://github.com/Manasvi2529/CareerCopilot-AI-2.0",
    liveDemoUrl: "https://careercopilot-ai-20-mm5mswyqqn7cnmav7tdbzn.streamlit.app",
    liveDemoLabel: "Open Streamlit App",
    liveDemoNote: "Hosted on Streamlit Community Cloud; user provides an OpenRouter API key in the sidebar for LLM modules.",
    previewType: "careercopilot2",
    pipelineSteps: ["PDF Upload", "Text Extraction", "ATS & Role Match", "Skill Gaps", "AI Rewrite & Coach"],
    fallbackUpdatedAt: "2026-10-28T19:15:01Z"
  },
  {
    slug: "youtube-rag-assistant",
    repoName: "youtube-rag-assistant",
    title: "YouTube RAG Assistant",
    subtitle: "Conversational Video Transcript Q&A via LangChain, FAISS & Gemini",
    category: "AI & Voice / RAG",
    featured: false,
    statusBadge: "Streamlit App · RAG",
    shortDescription:
      "A Retrieval-Augmented Generation (RAG) assistant that indexes long video transcripts into FAISS vector embeddings and answers conversational questions using Google Gemini.",
    problemStatement:
      "Finding specific explanations inside long technical lectures or video transcripts manually is time-consuming and prone to missed context.",
    solutionSummary:
      "Implemented a Streamlit RAG pipeline using LangChain text splitting, Gemini vector embeddings, FAISS similarity retrieval, and chat-history-aware grounded answering.",
    implementationDetails: [
      "Chunked transcript text using LangChain RecursiveCharacterTextSplitter (chunk_size=1000, chunk_overlap=200) to preserve semantic continuity.",
      "Embedded chunks with GoogleGenerativeAIEmbeddings (models/gemini-embedding-001) and stored vectors in an in-session FAISS index configured for top-k (k=4) similarity retrieval.",
      "Prompted ChatGoogleGenerativeAI with explicit transcript-grounding instructions and prior conversation history so follow-up questions stay factual."
    ],
    challengesAndTradeoffs: [
      "Preventing LLM hallucination outside the video transcript by enforcing strict context-only answering rules and fallback messages.",
      "Current implementation processes pasted transcript text directly inside the Streamlit UI rather than auto-scraping URLs server-side."
    ],
    features: [
      "Transcript chunking with overlap preservation",
      "Gemini vector embeddings & FAISS similarity search",
      "Multi-turn conversational chat memory",
      "Strict transcript-grounded answering prompts"
    ],
    technologies: ["Python", "Streamlit", "LangChain", "FAISS", "Google Gemini API"],
    primaryLanguage: "Python",
    repoUrl: "https://github.com/Manasvi2529/youtube-rag-assistant",
    liveDemoUrl: "https://youtube-rag-assistant-kbjfy7ptzdf29m49e3uv6k.streamlit.app/",
    liveDemoLabel: "Open Streamlit App",
    liveDemoNote: "Hosted on Streamlit Community Cloud; accepts user Gemini API key in the UI.",
    previewType: "youtuberag",
    pipelineSteps: ["Transcript Input", "Chunk Split (1000)", "Gemini Embeddings", "FAISS Top-K", "Grounded Chat"],
    fallbackUpdatedAt: "2026-10-27T07:12:24Z"
  },
  {
    slug: "ecommerce-profit-analysis",
    repoName: "ecommerce-profit-analysis",
    title: "E-Commerce Profit Leakage Dashboard",
    subtitle: "Retail Margin Diagnostics, RFM Segmentation & Power BI",
    category: "Data & BI",
    featured: false,
    statusBadge: "Power BI + Notebook",
    shortDescription:
      "Analyzes 9,994 retail orders ($2.30M sales, 12.47% profit margin) using Python, Pandas, Plotly, and Power BI to diagnose discount-driven profit leakage and segment Champion customers.",
    problemStatement:
      "High top-line sales often mask severe margin erosion caused by aggressive discounting and loss-making sub-categories.",
    solutionSummary:
      "Combined an 88-cell Python/Pandas/Plotly exploratory analysis notebook on the Sample Superstore dataset with an executive Power BI dashboard (.pbix) tracking regional margins, loss leaders, and RFM customer cohorts.",
    implementationDetails: [
      "Cleaned and parsed 9,994 order records in Python/Pandas, deriving order month/year/day features and Sales-to-Profit ratios across customer segments.",
      "Quantified profit leakage across sub-categories (identifying Furniture discount rates averaging 17.4% vs. Tables losing -$17.7K and Bookcases losing -$3.47K) and mapped regional performance (West region highest profit).",
      "Implemented quantile-based RFM (Recency, Frequency, Monetary) customer scoring to isolate high-value Champion segments.",
      "Built an interactive Power BI dashboard (Ecommerce_Profit_Leakage_Dashboard.pbix) with Region, Segment, and Category slicers and KPI cards ($2.30M Sales, $286.40K Profit, 12.47% Margin, 5K Orders)."
    ],
    challengesAndTradeoffs: [
      "Translating raw transactional rows into executive-ready Power BI KPI cards while preserving drill-down diagnostics on negative-margin items.",
      "Balancing visual clarity across time-series trends and SKU-level loss rankings."
    ],
    features: [
      "Executive Power BI KPI dashboard with interactive slicers",
      "Discount vs. profit leakage & loss-making SKU analysis",
      "Category, sub-category & regional profitability diagnostics",
      "RFM (Recency, Frequency, Monetary) customer segmentation",
      "Interactive Plotly visualizations in Jupyter Notebook"
    ],
    technologies: ["Python", "Pandas", "Plotly", "Power BI", "Data Cleaning", "Exploratory Data Analysis"],
    primaryLanguage: "Jupyter Notebook",
    repoUrl: "https://github.com/Manasvi2529/ecommerce-profit-analysis",
    liveDemoUrl: null,
    liveDemoNote: "Includes interactive .pbix Power BI file, Python notebook, dataset, and dashboard screenshot on GitHub.",
    screenshotPath: "/images/projects/ecommerce-bi.png",
    screenshotAlt: "E-Commerce Profit Leakage and Business Analytics Power BI Dashboard showing $2.30M sales, $286.40K profit, and 12.47% profit margin",
    previewType: "bi-image",
    pipelineSteps: ["Superstore CSV", "Pandas Cleaning", "Leakage & RFM EDA", "Plotly Charts", "Power BI Dashboard"],
    fallbackUpdatedAt: "2026-06-12T12:56:51Z"
  },
  {
    slug: "careercopilot-bi",
    repoName: "CareerCopilot-AI",
    title: "CareerCopilot AI — Job Market BI",
    subtitle: "Job Market Skill Demand & Readiness Analytics Dashboard",
    category: "Data & BI",
    featured: false,
    statusBadge: "Power BI + Notebook",
    shortDescription:
      "Data science and Power BI analysis across 12,217 job postings (6.43K titles, 3.95K companies, 2.05K locations) extracting top technical skills and generating role readiness scores.",
    problemStatement:
      "Students planning technical upskilling lack quantitative visibility into which skills employers actually demand across thousands of postings.",
    solutionSummary:
      "Built a Python EDA pipeline and Power BI intelligence dashboard quantifying top in-demand skills (Python 4.8K, SQL 4.6K), hiring hubs, and a role-based skill-gap readiness calculator.",
    implementationDetails: [
      "Processed 12,217 job posting and skill records in Jupyter Notebook using Pandas, NumPy, and Matplotlib to explode and rank top-20 requested skills.",
      "Created a Python skill-gap & readiness scoring helper comparing candidate skills against Data Analyst, Business Analyst, Data Scientist, and Data Engineer benchmarks.",
      "Built CareerCopilot_AI_Dashboard.pbix in Power BI visualizing KPI cards (6.431K Total Jobs, 3.948K Hiring Companies, 2.051K Locations), top demand bars, job type splits, and top hiring cities."
    ],
    challengesAndTradeoffs: [
      "Normalizing comma-separated skill lists across thousands of heterogeneous postings for accurate frequency counts.",
      "Evolved later from this static BI + notebook analytics foundation into the live Streamlit + LLM web app in CareerCopilot AI 2.0."
    ],
    features: [
      "Skill demand ranking across 12,217 job postings",
      "Power BI dashboard with Job Type & Location filters",
      "Role-based skill-gap and readiness score calculation",
      "Hiring company & city demand distribution charts"
    ],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Power BI", "Exploratory Data Analysis"],
    primaryLanguage: "Jupyter Notebook",
    repoUrl: "https://github.com/Manasvi2529/CareerCopilot-AI",
    liveDemoUrl: null,
    liveDemoNote: "Includes Power BI .pbix file, CSV datasets, Python notebook, and dashboard screenshot on GitHub.",
    screenshotPath: "/images/projects/careercopilot-bi.png",
    screenshotAlt: "CareerCopilot AI Job Market Intelligence Power BI Dashboard showing 6.431K jobs, 3.948K companies, and top in-demand skills led by Python and SQL",
    previewType: "bi-image",
    pipelineSteps: ["Job Postings CSV", "Skill Explosion", "Readiness Scoring", "Matplotlib EDA", "Power BI Report"],
    fallbackUpdatedAt: "2026-06-14T06:25:01Z"
  }
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
