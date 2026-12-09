export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "code" | "layers" | "brain" | "chart" | "database";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages used across backend services, web apps, and data workflows",
    iconName: "code",
    skills: ["Python", "Java", "SQL", "JavaScript", "TypeScript", "HTML", "CSS"]
  },
  {
    id: "web-backend",
    title: "Frontend & Backend",
    subtitle: "Frameworks and APIs for end-to-end web and AI application delivery",
    iconName: "layers",
    skills: [
      "Next.js",
      "React",
      "FastAPI",
      "Streamlit",
      "REST APIs",
      "API Development",
      "Frontend/Backend Integration"
    ]
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Applied ML foundations, LLM orchestration, voice pipelines, and RAG systems",
    iconName: "brain",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Generative AI",
      "Agentic AI",
      "LLM Integration",
      "OpenRouter API",
      "LangChain",
      "FAISS",
      "Speech Recognition",
      "Text-to-Speech"
    ]
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    subtitle: "Data wrangling, exploratory analysis, clustering, and BI storytelling",
    iconName: "chart",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Plotly",
      "Power BI",
      "Microsoft Excel",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "DBSCAN"
    ]
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    subtitle: "Relational storage, version control, and collaborative engineering",
    iconName: "database",
    skills: ["SQLite", "PostgreSQL", "Git", "GitHub"]
  }
];
