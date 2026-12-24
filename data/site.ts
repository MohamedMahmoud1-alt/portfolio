// One line to change. Aligned to his CV PDF (Fourth-year, GPA 3.2/4.0).
const YEAR_OF_STUDY = "fourth-year" as const;

export const site = {
  name: "Mohamed Mahmoud Salem",
  legalName: "Mohamed Mahmoud Mohamed Salem",
  role: "AI Engineering Student",
  tagline: "Machine Learning · Deep Learning · NLP · Computer Vision · Generative AI",
  location: "Ismailia, Egypt",
  email: "mohamedmahmoud121519@gmail.com",
  phone: "+20 127 406 6941",

  // Used for canonical/OG/sitemap URLs. The previous fallback pointed at a
  // Vercel host that returns DEPLOYMENT_NOT_FOUND, so it now matches the
  // project that actually serves this site.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mohamedsalem.vercel.app",

  /* ---------------------------------------------------------------
     Two open facts. Each is one line to change; nothing else reads
     the wording, so editing here is enough.
     ---------------------------------------------------------------
     1. yearOfStudy — fourth-year, from his CV PDF
        (mohamedsalem.vercel.app/cv). It appears in the About facts list.
        Change YEAR_OF_STUDY at the top of this file, not here.
     2. positioning — "internships" is what the site said before the
        rebuild. Set to "freelance" to switch the hero status line and
        the primary call to action to freelance work.
     --------------------------------------------------------------- */
  yearOfStudy: YEAR_OF_STUDY,
  positioning: "internships" as "internships" | "freelance",

  heroRole: "AI engineering student × computer vision & applied ML",
  heroBio:
    "I build computer-vision systems that have to hold up outside a notebook — a real-time drowning detector and a PPE compliance checker among them. I study AI engineering in Ismailia and keep the parts I ship measurable.",

  proof: [
    { value: "12", label: "projects built and documented" },
    { value: "2nd", label: "IEEE Suez Canal AI Competition, 2026" },
    { value: "15", label: "completed certifications" },
  ],

  aboutQuote:
    "Most of what I build ends in a number I can't fake: precision, latency, a passing test suite.",
  aboutParagraphs: [
    "I'm an AI engineering student in Ismailia, working mostly in computer vision and applied machine learning: a drowning-detection pipeline that follows swimmers across a pool camera, a PPE compliance checker, a U-Net for MRI segmentation, and a bilingual fake-news classifier.",
    "Alongside coursework I train and compete — 2nd place at the IEEE Suez Canal AI Competition in May 2026, 500+ hours of applied training through NTI, MCIT, NVIDIA DLI and ITI, and a co-authored paper on solar-power forecasting that is under review. I also lead the technical team at the Microsoft Student Club at Suez Canal University.",
  ],

  facts: [
    { k: "Location", v: "Ismailia, Egypt" },
    {
      k: "Studying",
      v: `B.Eng. — Electrical and Electronics Engineering (Artificial Intelligence), New Ismailia National University (Nov 2023 – Jul 2028) · ${YEAR_OF_STUDY}`,
    },
    { k: "GPA", v: "3.2 / 4.0" },
    { k: "Languages", v: "Arabic (native) · English (professional)" },
    {
      k: "Currently",
      v: "Agentic AI trainee, DEPI Round 5 — LLM orchestration and RAG",
    },
  ],

  /* ---- content kept from the previous build (used by legacy sections) ---- */
  heroHeadline: "I build AI that has to actually work.",
  heroSubheadline:
    "AI Engineering student and Technical Head of the Microsoft Student Club — turning coursework into working systems across ML, computer vision, NLP, and generative AI, trained through 500+ hours of applied programs at NTI, NVIDIA DLI, ITI, and MCIT.",

  seoDescription:
    "Portfolio of Mohamed Mahmoud Salem, an AI engineering student specialising in computer vision, deep learning and applied machine learning. Real-time drowning detection, PPE detection, medical image segmentation, and a co-authored solar-forecasting paper under review.",

  seoKeywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Artificial Intelligence Engineering Student",
    "Deep Learning",
    "NLP Engineer",
    "Computer Vision",
    "Generative AI",
    "LLM",
    "Mohamed Mahmoud Salem",
  ],

  about: {
    eyebrow: "About",
    heading: "Building AI systems that hold up under real evaluation.",
    paragraphs: [
      "I'm an AI engineering student who has spent the past two years turning coursework into competitive, working systems. In May 2026 I placed 2nd in the IEEE Suez Canal University AI Competition.",
      "My project range covers the full AI stack: a bilingual Arabic/English fake-news classifier, a 7-class facial emotion recogniser trained on 50,000+ images, a Gemini-powered multimodal assistant, a YOLO-based workplace safety detector, and a rule-based expert system combining fuzzy logic with MYCIN and Bayesian confidence models.",
      "The technical foundation behind all of this is structured and evaluated — over 500 hours of applied training across NTI, MCIT, NVIDIA's Deep Learning Institute, and ITI, plus 15 completed certifications. I'm currently training in Agentic AI at DEPI (Round 5, through January 2027).",
      "Outside of my own projects, I lead as Technical Head of the Microsoft Student Club at Suez Canal University, organising AI/ML workshops and mentoring other students.",
    ],
  },

  usp: {
    eyebrow: "Why work with me",
    heading: "What I bring to an AI team",
    points: [
      {
        title: "Competition-tested, not just coursework-tested",
        description:
          "Placed 2nd in the IEEE Suez Canal University AI Competition (May 2026).",
      },
      {
        title: "Full-spectrum AI builder",
        description:
          "Twelve applied projects spanning classical ML, deep learning, computer vision, multilingual NLP, expert systems, and generative AI.",
      },
      {
        title: "Research-grade rigor",
        description:
          "Co-author on a peer-reviewed paper (under review) combining ELM and Harris Hawks Optimization for solar power forecasting, reaching an R² of 0.993.",
      },
      {
        title: "Structured, evaluated training",
        description:
          "500+ hours across five applied programs (NTI, MCIT, NVIDIA DLI, ITI), each closed out with a scored evaluation, plus 15 completed certifications.",
      },
      {
        title: "Leads technical teams",
        description:
          "Technical Head of the Microsoft Student Club at Suez Canal University, running AI/ML workshops and mentoring other students.",
      },
    ],
  },
} as const;

export const availability =
  site.positioning === "freelance"
    ? "Open to freelance AI work · Ismailia, Egypt"
    : "Open to AI/ML engineering internships · Ismailia, Egypt";

export const primaryCtaLabel =
  site.positioning === "freelance" ? "Start a project" : "Get in touch";
