import { z } from "zod";

export const BlogCategorySlugSchema = z.enum([
  "ias-preparation",
  "upsc-prelims",
  "upsc-interview",
  "dr-khan",
]);

export type BlogCategorySlug = z.infer<typeof BlogCategorySlugSchema>;

export const BlogCategorySchema = z.object({
  slug: BlogCategorySlugSchema,
  label: z.string().min(1),
  eyebrow: z.string().min(1),
  description: z.string().min(1),
  recommendedHref: z.string().min(1),
  recommendedLabel: z.string().min(1),
});

export type BlogCategoryMeta = z.infer<typeof BlogCategorySchema>;

export const BlogPostSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  category: BlogCategorySlugSchema,
  readTime: z.string().min(1),
  publishedDate: z.string().min(1),
  author: z.string().min(1),
  stageTag: z.string().min(1),
  excerpt: z.string().min(1),
  keyTakeaways: z.array(z.string().min(1)).min(3),
});

export type BlogPost = z.infer<typeof BlogPostSchema>;

export const MediaHighlightSchema = z.object({
  id: z.string().min(1),
  outlet: z.string().min(1),
  format: z.enum(["National Feature", "Ranker Interview", "Editorial Analysis", "Video Dialogue"]),
  year: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  highlightPoint: z.string().min(1),
});

export type MediaHighlight = z.infer<typeof MediaHighlightSchema>;

export const DrKhanProfileSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  foundedYear: z.number().int(),
  portraitSrc: z.string().min(1),
  portraitAlt: z.string().min(1),
  headline: z.string().min(1),
  philosophySummary: z.string().min(1),
  quotes: z.array(
    z.object({
      id: z.string().min(1),
      quote: z.string().min(1),
      context: z.string().min(1),
    })
  ),
  milestones: z.array(
    z.object({
      period: z.string().min(1),
      title: z.string().min(1),
      detail: z.string().min(1),
    })
  ),
  guidancePillars: z.array(
    z.object({
      id: z.string().min(1),
      badge: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      keyFocus: z.array(z.string().min(1)).min(2),
    })
  ),
  gsHighestRecords: z.array(
    z.object({
      name: z.string().min(1),
      rank: z.string().min(1),
      cycle: z.string().min(1),
      achievement: z.string().min(1),
    })
  ),
});

export type DrKhanProfile = z.infer<typeof DrKhanProfileSchema>;

const RAW_DR_KHAN_PROFILE: DrKhanProfile = {
  name: "Dr. A.R. Khan",
  role: "Founder & Chief Mentor, Khan Study Group (KSG India)",
  foundedYear: 2008,
  portraitSrc: "/images/site/dr-khan-in.jpg",
  portraitAlt: "Dr. A.R. Khan, Founder and Chief Mentor of KSG India",
  headline: "Mentoring Civil Services Aspirants With Conceptual Rigor Since 2008",
  philosophySummary:
    "Since establishing Khan Study Group in 2008, Dr. A.R. Khan has championed a disciplined preparation ethos: know clearly what to study and what not to study, build rock-solid General Studies fundamentals, practice answer writing daily under timed feedback, and approach the UPSC Personality Test with intellectual honesty.",
  quotes: [
    {
      id: "quote-specialists",
      quote:
        "It pays to study with specialists... we are a hardworking team, those who are willing to work hard should join us.",
      context: "Core KSG Classroom Conviction",
    },
    {
      id: "quote-scrutiny",
      quote:
        "Success in UPSC CSE comes not from reading twenty books once, but from scrutinizing core concepts ten times and articulating them in seven minutes.",
      context: "AWSDP+ & General Studies Orientation",
    },
    {
      id: "quote-interview",
      quote:
        "The UPSC Personality Test does not reward rehearsed slogans; it respects administrative balance, self-awareness across your DAF, and calm reasoning under pressure.",
      context: "KSG Mock Interview Board Guidance",
    },
  ],
  milestones: [
    {
      period: "2008",
      title: "Foundation of Khan Study Group (KSG India)",
      detail:
        "Launched KSG with a focus on General Studies mastery, bilingual study clarity, and direct mentor accessibility for serious UPSC Civil Services aspirants.",
    },
    {
      period: "2013–2019",
      title: "All India Highest General Studies Score 3 Times in 5 Years",
      detail:
        "KSG classroom scholars Rachit Raj (AIR 3), Tina Dabi (AIR 1), and Srushti Jayant Deshmukh (AIR 5) secured the highest GS marks nationwide.",
    },
    {
      period: "2018–2023",
      title: "AWSDP+, PT Shala & 8-City Campus Expansion",
      detail:
        "Scaled structured answer-writing skill workshops, daily Nitya Parikshan drills, and regional centers across New Delhi, Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata.",
    },
    {
      period: "2024–Present",
      title: "KSG Online Learning (KOL), PMP & PYQs With Dr. A.R. Khan",
      detail:
        "Unified offline campuses with live interactive KOL cohorts, Personalized Mentorship Programme (1:10 to 1:25 ratio), and analytical PYQ decoding seminars.",
    },
  ],
  guidancePillars: [
    {
      id: "pillar-gs-clarity",
      badge: "General Studies Core",
      title: "Scrutinized Syllabus & PYQ Anchoring",
      description:
        "Dr. A.R. Khan leads curriculum design across GS Foundation (GSFC) and Advance Foundation (AFC), mapping every lecture to 10-year UPSC Prelims and Mains Previous Year Questions.",
      keyFocus: [
        "Eliminates redundant reference clutter through primary NCERT and committee-report synthesis",
        "Connects Current Connect (CIWP) and HIeFeeds developments directly to static GS papers",
      ],
    },
    {
      id: "pillar-awsdp",
      badge: "Answer Writing",
      title: "AWSDP+ Daily Mains Skill Architecture",
      description:
        "Knowledge without articulation cannot score in UPSC Mains. Under Dr. Khan's framework, aspirants practice directive precision, micro-diagrams, and constitutional citations under strict 7-minute and 11-minute clocks.",
      keyFocus: [
        "48-hour mentor evaluation loops with line-by-line structural and analytical remarks",
        "Dedicated Essay and Ethics (GS IV) case-study workshops for scoring above 130+ marks",
      ],
    },
    {
      id: "pillar-interview",
      badge: "Personality Test",
      title: "DAF-Centric Mock Interview Boards",
      description:
        "Every candidate shortlisted for the UPSC Personality Test undergoes detailed DAF dissection, home-state socio-economic briefing, and realistic board simulations with retired bureaucrats and Dr. Khan.",
      keyFocus: [
        "Line-by-line DAF interrogation across academics, hobbies, service preferences, and work history",
        "Recorded panel debriefs measuring poise, ethical neutrality, and administrative judgment",
      ],
    },
    {
      id: "pillar-bilingual",
      badge: "Bilingual Equity",
      title: "Parallel English & हिन्दी Academic Ecosystem",
      description:
        "KSG ensures Hindi-medium and English-medium aspirants receive identical analytical rigor through dual-language HIeFeeds briefs, bilingual booklets, and dedicated campus faculty.",
      keyFocus: [
        "Consistent conceptual terminology across English and हिन्दी General Studies batches",
        "Equal mentor allocation through Personalized Mentorship Programme (PMP) cohorts",
      ],
    },
  ],
  gsHighestRecords: [
    {
      name: "Srushti Jayant Deshmukh",
      rank: "AIR 5",
      cycle: "UPSC CSE 2018-19",
      achievement: "All India Highest Marks in General Studies · Classroom & AWSDP+",
    },
    {
      name: "Tina Dabi",
      rank: "AIR 1",
      cycle: "UPSC CSE 2015-16",
      achievement: "All India Rank 1 & Highest General Studies Marks · KSG Classroom",
    },
    {
      name: "Rachit Raj",
      rank: "AIR 3",
      cycle: "UPSC CSE 2013-14",
      achievement: "All India Top 3 & Highest General Studies Marks · KSG Classroom",
    },
  ],
};

export const DR_KHAN_PROFILE: DrKhanProfile = DrKhanProfileSchema.parse(RAW_DR_KHAN_PROFILE);

const RAW_MEDIA_HIGHLIGHTS: MediaHighlight[] = [
  {
    id: "media-gs-hat-trick",
    outlet: "National Education & Career Press",
    format: "National Feature",
    year: "2019–2025",
    title: "How KSG Classroom Pedagogy Produced Three All-India Highest GS Scores",
    summary:
      "National press coverage spotlighting Khan Study Group's structured answer-writing system and General Studies score consistency across Tina Dabi (AIR 1), Rachit Raj (AIR 3), and Srushti Jayant Deshmukh (AIR 5).",
    highlightPoint: "Spotlighted AWSDP+ daily answer writing and faculty mentorship discipline.",
  },
  {
    id: "media-topper-dialogues",
    outlet: "KSG Ranker Spotlight Series",
    format: "Ranker Interview",
    year: "2024–2025",
    title: "UPSC CSE Rankers Share Answer-Writing & Mock Interview Turning Points",
    summary:
      "Video and print dialogues featuring successful civil servants reflecting on how KSG's Mains Test Series (MTS), Current Connect briefs, and Dr. A.R. Khan's mock board reviews helped refine their final attempt.",
    highlightPoint: "Candid breakdowns of Prelims elimination habits and DAF preparation.",
  },
  {
    id: "media-bilingual-upsc",
    outlet: "Civil Services Academic Forums",
    format: "Editorial Analysis",
    year: "2025",
    title: "Bridging the English–हिन्दी Resource Gap Through HIeFeeds & Current Connect",
    summary:
      "Editorial coverage examining how KSG India standardized bilingual current affairs digests and NCERT NEEV modules so aspirants from Tier-2 and Tier-3 cities access identical analytical depth.",
    highlightPoint: "Recognized for parallel English and हिन्दी UPSC reference parity.",
  },
  {
    id: "media-pt-shala-sprint",
    outlet: "UPSC Preparation Digest",
    format: "Editorial Analysis",
    year: "2025",
    title: "Adapting to Statement-Pair Prelims Questions With PT Shala & Nitya Parikshan",
    summary:
      "An inside look at KSG's shift away from rote trick-based MCQ coaching toward conceptual elimination, constitutional precision, and daily Nitya Parikshan recall drills.",
    highlightPoint: "Detailed analysis of post-2023 UPSC Prelims difficulty calibration.",
  },
  {
    id: "media-dr-khan-pyq-seminar",
    outlet: "KSG Open Seminar Broadcasts",
    format: "Video Dialogue",
    year: "2024–2026",
    title: "Dr. A.R. Khan on Decoding 10 Years of UPSC Examiner Intent",
    summary:
      "Broadcasted seminar series guiding aspirants across New Delhi, Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata on reading UPSC Prelims and Mains Previous Year Questions as a syllabus blueprint.",
    highlightPoint: "Over 50,000+ aspirants reached across classroom hubs and KOL live streams.",
  },
  {
    id: "media-personality-test-panel",
    outlet: "Public Administration & Governance Review",
    format: "National Feature",
    year: "2025",
    title: "Inside KSG's Personality Test Board Simulations With Retired Civil Servants",
    summary:
      "Coverage of KSG India's multi-member mock interview panels that evaluate ethical integrity, policy trade-offs, and calm communication without scripted template answers.",
    highlightPoint: "Focuses on authentic DAF alignment and balanced administrative perspective.",
  },
];

export const MEDIA_HIGHLIGHTS: MediaHighlight[] =
  z.array(MediaHighlightSchema).parse(RAW_MEDIA_HIGHLIGHTS);

export const BLOG_CATEGORY_SLUGS = [
  "ias-preparation",
  "upsc-prelims",
  "upsc-interview",
  "dr-khan",
] as const;

const RAW_BLOG_CATEGORIES: BlogCategoryMeta[] = [
  {
    slug: "ias-preparation",
    label: "IAS Preparation",
    eyebrow: "FOUNDATION & MAINS STRATEGY",
    description:
      "Long-horizon Civil Services study calendars, NCERT-to-GS integration, AWSDP+ answer-writing discipline, and optional subject balance.",
    recommendedHref: "/courses/gs-foundation",
    recommendedLabel: "Explore GS Foundation (GSFC)",
  },
  {
    slug: "upsc-prelims",
    label: "UPSC Prelims",
    eyebrow: "STAGE 1 · GS I & CSAT MASTERY",
    description:
      "Analytical methods for handling multi-statement Prelims traps, CSAT comprehension accuracy, and 18-month Current Connect revision loops.",
    recommendedHref: "/pt-shala",
    recommendedLabel: "Explore PT Shala Prelims Track",
  },
  {
    slug: "upsc-interview",
    label: "UPSC Interview",
    eyebrow: "STAGE 3 · PERSONALITY TEST (275 MARKS)",
    description:
      "Practical frameworks for DAF line-by-line scrutiny, home-state and optional questions, and poised administrative responses before the UPSC Board.",
    recommendedHref: "/upsc-hub/interviews",
    recommendedLabel: "Try AI Interview Studio",
  },
  {
    slug: "dr-khan",
    label: "Dr. A.R. Khan Insights",
    eyebrow: "MENTOR'S DESK · EST. 2008",
    description:
      "Direct academic perspectives from KSG Founder Dr. A.R. Khan on PYQ decoding, avoiding resource overload, and cultivating civil-service temperament.",
    recommendedHref: "/about/dr-khan",
    recommendedLabel: "Read Dr. A.R. Khan Profile",
  },
];

export const BLOG_CATEGORIES: BlogCategoryMeta[] =
  z.array(BlogCategorySchema).parse(RAW_BLOG_CATEGORIES);

const RAW_BLOG_POSTS: BlogPost[] = [
  // IAS Preparation (3 posts)
  {
    slug: "12-month-integrated-prelims-mains-calendar",
    title: "Designing a 12-Month Integrated Prelims + Mains UPSC Study Calendar",
    category: "ias-preparation",
    readTime: "7 min read",
    publishedDate: "Feb 2026",
    author: "KSG Academic Research Desk",
    stageTag: "GS Foundation & Mains",
    excerpt:
      "Why treating Prelims and Mains as isolated silos derails first-attempt timelines—and how to sequence NCERTs, core GS papers, optional subjects, and weekly answer writing in three balanced phases.",
    keyTakeaways: [
      "Dedicate Months 1–5 to NCERT foundations, GS core concepts, and Optional Paper I while writing 2 timed answers daily.",
      "Use Months 6–8 to complete Optional Paper II, Ethics (GS IV) case studies, and Current Connect integration.",
      "Reserve the final 100 days before Prelims strictly for PT Shala objective sprints, Nitya Parikshan drills, and CSAT timing.",
    ],
  },
  {
    slug: "seven-minute-mains-answer-architecture",
    title: "The 7-Minute Mains Answer Architecture: Directives, Data & Constitutional Anchors",
    category: "ias-preparation",
    readTime: "6 min read",
    publishedDate: "Jan 2026",
    author: "AWSDP+ Mentorship Faculty",
    stageTag: "Mains Answer Writing",
    excerpt:
      "Examiners spend less than 90 seconds per 10-marker response. Learn how structured introductions, directive-matched subheadings, and NITI Aayog or Supreme Court citations lift GS scores.",
    keyTakeaways: [
      "Decode the verb first: 'Critically examine' requires balanced pros and cons, whereas 'Elucidate' demands clear explanation with examples.",
      "Limit introductions to 25–30 words anchored in a recent committee report, constitutional article, or verified statistic.",
      "End every 150-word or 250-word answer with a forward-looking administrative way forward rather than generic slogans.",
    ],
  },
  {
    slug: "ncert-to-standard-book-bridge",
    title: "From Class VI–XII NCERTs to Standard Texts: Knowing What Not to Read",
    category: "ias-preparation",
    readTime: "5 min read",
    publishedDate: "Jan 2026",
    author: "NEEV & Foundation Team",
    stageTag: "Beginner Roadmap",
    excerpt:
      "Accumulating multiple coaching handouts creates revision paralysis. Follow KSG's minimalist single-source rule to build durable conceptual retention across Polity, Economy, History, and Geography.",
    keyTakeaways: [
      "Complete Class VI–XII NCERTs with active margin summaries before opening any advanced reference volume.",
      "Adopt strictly one primary book per GS subject and layer Current Connect monthly updates onto those notes.",
      "Run 3-cycle spaced revision (24 hours, 7 days, 30 days) instead of expanding your booklist mid-year.",
    ],
  },

  // UPSC Prelims (3 posts)
  {
    slug: "navigating-upsc-statement-pair-prelims-questions",
    title: "Navigating 'How Many Pairs Are Correct?' in UPSC Prelims GS Paper I",
    category: "upsc-prelims",
    readTime: "6 min read",
    publishedDate: "Feb 2026",
    author: "PT Shala Prelims Cell",
    stageTag: "Prelims GS I",
    excerpt:
      "Recent UPSC Prelims cycles have curtailed classic two-option elimination shortcuts. Here is how conceptual precision, statutory accuracy, and Nitya Parikshan recall stabilize your score above the cutoff.",
    keyTakeaways: [
      "Identify absolute qualifiers ('only', 'exclusively', 'all') and verify statutory exceptions in Polity and Environment Acts.",
      "Anchor map-based International Relations and protected-area questions through visual atlas drills twice a week.",
      "Calibrate attempt volume in mock tests (typically 78–86 questions) based on your verified 75%+ accuracy band.",
    ],
  },
  {
    slug: "csat-paper-2-qualifying-safety-margin",
    title: "Securing a 90+ Safety Margin in CSAT (Prelims Paper II) Without Losing GS Hours",
    category: "upsc-prelims",
    readTime: "5 min read",
    publishedDate: "Jan 2026",
    author: "KSG CSAT Quantitative Lab",
    stageTag: "Prelims CSAT",
    excerpt:
      "Rising quantitative and logical reasoning difficulty has made CSAT a decisive filter. Build a reliable 90+ score with targeted 45-minute daily drills in reading inference and Class X numeracy.",
    keyTakeaways: [
      "Prioritize high-accuracy Number System, Ratio-Proportion, Permutation basics, and Data Sufficiency clusters.",
      "Practice UPSC PYQ comprehension passages to distinguish 'Assumption', 'Corollary', and 'Crux' question stems.",
      "Never leave CSAT for the last three weeks; run two full 2-hour simulated CSAT papers every fortnight from January.",
    ],
  },
  {
    slug: "18-month-current-affairs-prelims-revision",
    title: "18-Month Current Affairs Consolidation for Prelims: Economy, Sci-Tech & Environment",
    category: "upsc-prelims",
    readTime: "6 min read",
    publishedDate: "Dec 2025",
    author: "Current Connect Editorial Team",
    stageTag: "Current Affairs",
    excerpt:
      "UPSC rarely asks isolated trivia; it tests the static science, fiscal mechanism, or treaty mandate behind news headlines. Structure your HIeFeeds and Current Connect revision into 4 high-yield buckets.",
    keyTakeaways: [
      "Tag every PIB or RBI update to its underlying static concept (e.g., Liquidity Adjustment Facility, GDP deflator, or constitutional schedule).",
      "Maintain a dedicated spreadsheet for IUCN species status, biosphere reserves, and Ramsar sites cited in the news.",
      "Review emerging tech (AI governance, quantum missions, CRISPR, space payloads) with clear 'mechanism vs application' notes.",
    ],
  },

  // UPSC Interview (3 posts)
  {
    slug: "daf-line-by-line-audit-checklist",
    title: "Line-by-Line DAF Audit: Turning Every Entry Into a Structured Discussion",
    category: "upsc-interview",
    readTime: "7 min read",
    publishedDate: "Feb 2026",
    author: "KSG Personality Test Panel",
    stageTag: "Personality Test · DAF",
    excerpt:
      "Your Detailed Application Form (DAF) shapes 60% of your UPSC Personality Test conversation. Prepare factual depth, balanced opinions, and authentic reflections across every academic, hometown, and hobby field.",
    keyTakeaways: [
      "Prepare 3-layer briefs on your birth district and state: historical heritage, current socio-economic challenges, and flagship welfare schemes.",
      "Align your graduation discipline and prior work experience with public administration applications.",
      "Expect practical follow-up questions on your stated hobbies—avoid claiming interests you have not practiced recently.",
    ],
  },
  {
    slug: "handling-ethical-dilemmas-and-opinion-questions",
    title: "Handling Controversial Policy & Ethical Dilemma Questions Before the UPSC Board",
    category: "upsc-interview",
    readTime: "6 min read",
    publishedDate: "Jan 2026",
    author: "KSG Mock Board Mentors",
    stageTag: "Board Etiquette & Ethics",
    excerpt:
      "When board members challenge your stance on federalism, AI displacement, or administrative accountability, clarity and constitutional balance matter more than taking extreme sides.",
    keyTakeaways: [
      "Acknowledge valid competing concerns first, then anchor your recommendation in constitutional values and empirical evidence.",
      "Use calm, concise 45–60 second answers instead of long monologues so the panel can engage interactively.",
      "When you do not know a factual detail, admit it politely and transparently without guessing.",
    ],
  },
  {
    slug: "service-preference-and-cadre-reasoning",
    title: "Articulating Service Preferences (IAS, IPS, IFS) With Administrative Maturity",
    category: "upsc-interview",
    readTime: "5 min read",
    publishedDate: "Dec 2025",
    author: "KSG Interview Guidance Cell",
    stageTag: "Service Motivation",
    excerpt:
      "Move beyond generic 'serve the nation' replies when asked why you chose IAS, IPS, or IFS. Connect your temperament, skills, and grassroots awareness to the actual mandate of each service.",
    keyTakeaways: [
      "Understand the distinct field realities of district administration (IAS), law enforcement leadership (IPS), and diplomacy (IFS).",
      "Prepare thoughtful answers for why you ranked your second and third service preferences in that exact order.",
      "Support your motivation with concrete observations from Indian governance rather than textbook abstractions.",
    ],
  },

  // Dr. A.R. Khan Insights (3 posts)
  {
    slug: "dr-khan-on-knowing-what-not-to-study",
    title: "Dr. A.R. Khan on 'What Not to Study': Escaping the UPSC Information Trap",
    category: "dr-khan",
    readTime: "6 min read",
    publishedDate: "Feb 2026",
    author: "Dr. A.R. Khan",
    stageTag: "Mentor's Desk",
    excerpt:
      "Modern aspirants fail less from lack of effort and more from uncurated reading. Dr. A.R. Khan explains why disciplined pruning of sources is the single biggest separator in General Studies scores.",
    keyTakeaways: [
      "Every extra unvetted PDF dilutes revision frequency on high-probability UPSC core themes.",
      "Judge any current affairs article by one test: which GS syllabus line or Prelims discipline does this strengthen?",
      "True confidence in the exam hall grows from mastering limited, high-value material repeatedly.",
    ],
  },
  {
    slug: "decoding-upsc-pyqs-as-examiner-blueprint",
    title: "Decoding 10 Years of PYQs: Reading the UPSC Examiner's Mind",
    category: "dr-khan",
    readTime: "7 min read",
    publishedDate: "Jan 2026",
    author: "Dr. A.R. Khan",
    stageTag: "PYQs & Strategy",
    excerpt:
      "Previous Year Questions are not obsolete history—they reveal how UPSC frames ambiguity, integrates interdisciplinary themes, and rewards conceptual depth over surface memorization.",
    keyTakeaways: [
      "Analyze incorrect options in Prelims PYQs; they frequently reappear as primary question stems two or three years later.",
      "Map recurring Mains GS themes across Polity, Economy, and Ethics to see how UPSC evolves question complexity.",
      "Start every subject module by reviewing the last five years of PYQs before opening chapter one.",
    ],
  },
  {
    slug: "consistency-and-mental-resilience-across-cycles",
    title: "Sustaining Academic Discipline & Emotional Balance Across the UPSC Cycle",
    category: "dr-khan",
    readTime: "5 min read",
    publishedDate: "Dec 2025",
    author: "Dr. A.R. Khan",
    stageTag: "Mentorship & Mindset",
    excerpt:
      "Civil Services preparation is a year-long test of temperament as much as intellect. Dr. A.R. Khan reflects on daily habits, peer accountability, and bouncing back from mock test setbacks.",
    keyTakeaways: [
      "Protect a steady 7–8 hour daily study rhythm rather than erratic 14-hour sprints followed by burnout.",
      "Treat low mock test scores as diagnostic feedback on weak micro-topics, never as a verdict on potential.",
      "Stay anchored to mentor check-ins in PMP or study circles so isolation never clouds objective planning.",
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = z.array(BlogPostSchema).parse(RAW_BLOG_POSTS);

export function getBlogCategoryBySlug(slug: string): BlogCategoryMeta | undefined {
  return BLOG_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getBlogPostsByCategory(category?: BlogCategorySlug): BlogPost[] {
  if (!category) return BLOG_POSTS;
  return BLOG_POSTS.filter((post) => post.category === category);
}
