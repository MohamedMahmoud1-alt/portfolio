export type JourneyEntry = {
  year: string;
  period: string;
  title: string;
  org: string;
  tag?: "Education" | "Training" | "Award" | "Leadership";
  bullets: string[];
};

// Newest first. Everything here comes from his own site's data files
// (experience, education, achievements, leadership) — nothing added.
export const journey: JourneyEntry[] = [
  {
    year: "2026",
    period: "Jul 2026 – Jan 2027",
    title: "Agentic AI Trainee",
    org: "Digital Egypt Pioneers Initiative (DEPI) — Round 5",
    tag: "Training",
    bullets: [
      "Agentic AI workflows, LLM orchestration and Retrieval-Augmented Generation.",
      "Extends earlier generative-AI training into tool-using LLM agents.",
    ],
  },
  {
    year: "2026",
    period: "Jul 12 – Aug 6, 2026 · 120 hrs · 96.5%",
    title: "Computer Vision Trainee",
    org: "National Telecommunication Institute (NTI)",
    tag: "Training",
    bullets: [
      "120 hours of applied computer vision, including 90 technical and 30 freelancing hours.",
      "Closed out with a scored evaluation at 96.5%.",
    ],
  },
  {
    year: "2026",
    period: "May 2026",
    title: "2nd Place — IEEE Suez Canal AI Competition",
    org: "IEEE Suez Canal University Student Branch",
    tag: "Award",
    bullets: [
      "Second place in the AI Competition, judged on a live evaluation against other student engineers.",
    ],
  },
  {
    year: "2026",
    period: "Feb – Jun 2026",
    title: "Golden AI Member",
    org: "IEEE Suez Canal University Student Branch — AI Committee",
    tag: "Leadership",
    bullets: [
      "Recognised as Golden Member for April 2026 for dedication and performance.",
      "Delivered NLP and computer vision projects under expert mentorship.",
    ],
  },
  {
    year: "2026",
    period: "Jan 2026 – Present",
    title: "Technical Head",
    org: "Microsoft Student Club — Suez Canal University",
    tag: "Leadership",
    bullets: [
      "Leads the technical team in organising AI/ML workshops and technology sessions.",
      "Mentors members and produces technical content for student-focused initiatives.",
    ],
  },
  {
    year: "2025",
    period: "Oct 2025",
    title: "Deep Learning Trainee",
    org: "Cairo Syndicate of Engineers",
    tag: "Training",
    bullets: [
      "Built and evaluated neural networks and CNNs for image classification.",
      "Structured preprocessing, training and performance-evaluation methodology.",
    ],
  },
  {
    year: "2025",
    period: "Aug – Sep 2025",
    title: "Generative AI Trainee",
    org: "NVIDIA Deep Learning Institute (DLI) & ITI",
    tag: "Training",
    bullets: [
      "LLMs, prompt engineering and Retrieval-Augmented Generation.",
      "Built LLM applications through REST API integration and evaluated prompt output quality.",
    ],
  },
  {
    year: "2025",
    period: "Aug 2025",
    title: "Data Analysis Trainee",
    org: "Ministry of Communications and Information Technology (MCIT)",
    tag: "Training",
    bullets: [
      "Cleaned and analysed real datasets with Python, Pandas and NumPy.",
      "Built Power BI and Excel dashboards to communicate the findings.",
    ],
  },
  {
    year: "2025",
    period: "Jun – Jul 2025 · 120 hrs · 91%",
    title: "Machine Learning Trainee",
    org: "National Telecommunication Institute (NTI)",
    tag: "Training",
    bullets: [
      "120 hours of applied ML: predictive models for churn, flight pricing and salary estimation.",
      "Preprocessing pipelines evaluated on accuracy, precision, recall and F1.",
    ],
  },
  {
    year: "2025",
    period: "2025",
    title: "Hult Prize — Egypt National Competition",
    org: "Hult Prize Foundation",
    tag: "Award",
    bullets: ["Startup team member in Egypt's national round of the global competition."],
  },
  {
    year: "2023",
    period: "Nov 2023 – Jul 2028",
    title: "B.Eng. — Electrical and Electronics Engineering (Artificial Intelligence)",
    org: "New Ismailia National University · Ismailia, Egypt · GPA 3.2 / 4.0",
    tag: "Education",
    bullets: [
      "Electrical and Electronics Engineering programme with an artificial-intelligence track.",
    ],
  },
];

export type ExperienceItem = {
  title: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
};

// Kept for the legacy sections that still import it.
export const experience: ExperienceItem[] = [
  {
    title: "Agentic AI Trainee",
    organization: "Digital Egypt Pioneers Initiative (DEPI) — Round 5",
    period: "Jul 2026 – Jan 2027 (ongoing)",
    location: "Remote, Egypt",
    bullets: [
      "Training in agentic AI workflows, LLM orchestration, and Retrieval-Augmented Generation (RAG).",
    ],
  },
];
