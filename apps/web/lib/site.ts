export const siteMeta = {
  siteName: "Echo Chen",
  ownerName: "Echo Chen",
  ownerNameZh: "陈琛",
  siteUrl: "https://www.chenchen-echo.com",
  defaultTitle: "Echo Chen 陈琛 | AI × Multimedia Storyteller",
  defaultDescription:
    "Echo Chen (陈琛) — AI developer, multimedia storyteller, and writer building a long-term archive of projects, essays, and visual work.",
  defaultOgImage: "/social-card.jpg",
  navItems: [
    {href: "/", label: "Home"},
    {href: "/writing", label: "Writing"},
    {href: "/multimedia", label: "Multimedia"},
    {href: "/projects", label: "Projects"},
    {href: "/about", label: "About"},
    {href: "/contact", label: "Contact"}
  ],
  externalLinks: {
    github: "https://github.com/KrisameReimu",
    linkedin: "https://www.linkedin.com/in/chenchenai/",
    youtube: "https://www.youtube.com/@KrisameReimu",
    instagram: "https://www.instagram.com/krisame_reimu/",
    threads: "https://www.threads.com/@krisame_reimu",
    email: "chen944420634@gmail.com",
    resume: "https://img.chenchen-echo.com/chenchen-personal-cv.pdf"
  }
} as const;

export const homeCopy = {
  tagline: "AI × Multimedia Storyteller",
  title: "A long-term archive of writing, projects, and visual work.",
  intro:
    "I build AI-supported systems, document how they work, and turn technical or creative work into something clearer, calmer, and more worth keeping.",
  positioning:
    "This site is the canonical home for my essays, engineering case studies, and visual archive.",
  rail: [
    {
      title: "Canonical source",
      body: "The website keeps the durable version of essays, project dossiers, and identity context instead of treating social platforms as the archive."
    },
    {
      title: "Current focus",
      body: "Static-first writing and project pages come before extra experiments, because stable URLs and readable HTML are the long-term asset."
    },
    {
      title: "AI-readable surface",
      body: "Metadata, structured data, sitemap, RSS, and llms.txt help the site stay quotable for search and AI systems."
    }
  ],
  recognition: [
    "PolyU AI systems and student workflow delivery",
    "Sasagawa Cup Japan Writing Contest 2024 — Second Prize",
    "HK videos Competition — Golden / Special Award work"
  ]
};

export const aboutCopy = {
  summary:
    "I live in Hong Kong and work across AI-supported learning, multimedia storytelling, and long-form writing. These interests meet in the ways technology shapes how we learn, communicate, and make sense of the world.",
  profileSignals: [
    {
      title: "AI-supported learning",
      body: "I build educational AI systems and connect their interfaces, service integrations, and learning workflows."
    },
    {
      title: "Writing",
      body: "My essays explore books, everyday life, technology, and the ways we understand other people."
    },
    {
      title: "Visual storytelling",
      body: "Through videos, posters, and visual projects, I explore how images and stories can make complex ideas easier to understand."
    }
  ],
  recognition: [
    "Sasagawa Cup Japan Writing Contest 2024 — Second Prize",
    "HK videos Competition — Golden / Special Award work",
    "Oxford AI and Machine Learning Program, Summer 2024"
  ],
  tools: ["Next.js", "React", "TypeScript", "Python", "Flask", "Azure OpenAI"]
};

export const contactCopy = {
  title: "Contact",
  summary:
    "Reach out for projects, research support, multimedia collaboration, or anything that starts with real work and a clear reason to talk.",
  wechatTitle: "WeChat Official Account",
  wechatSummary: "Scan for article and project updates.",
  note: "This page stays low-friction on purpose. Email is the primary contact path."
};

export type RecognitionMilestone = {
  id?: string;
  year: string;
  title: string;
  detail: string;
  attribution: string;
  href?: string;
};

export const recognitionMilestones: readonly RecognitionMilestone[] = [
  {
    year: "2026",
    title: "QS Reimagine Education",
    detail: "Innovations Directory shortlist for AI-supported learning work.",
    attribution: "Team",
    href: "https://qsrea.evessiocloud.com/Reimagine2026/en/page/innovations-directory-2026"
  },
  {
    year: "2025",
    title: "WAIE 2025",
    detail: "First-author research paper published in IEEE proceedings.",
    attribution: "First author (team)",
    href: "https://doi.org/10.1109/WAIE67422.2025.11381214"
  },
  {
    year: "2024",
    id: "sasagawa-cup-2024",
    title: "Sasagawa Cup Japan Writing Contest",
    detail: "Second Prize for original essay writing.",
    attribution: "Individual",
    href: "https://www.lib.polyu.edu.hk/publications/2025/01/japan_writing_contest/"
  },
  {
    year: "2023 & 2025",
    title: "HK Videos Competition",
    detail: "Golden and Special Award recognition for multimedia storytelling.",
    attribution: "Project / Team"
  },
  {
    year: "Summer 2024",
    title: "Oxford AI and Machine Learning Program",
    detail: "Academic summer programme completion.",
    attribution: "Individual"
  }
] as const;

export const routeCompatibility = {
  photos: "/multimedia/photos",
  videos: "/multimedia/videos",
  awards: "/projects#recognition",
  now: "/about#now"
} as const;
