import { z } from "zod";
import {
  CourseProgramSchema,
  TestSeriesItemSchema,
  type CourseProgram,
  type TestSeriesItem,
} from "@/lib/ksg/schemas";

export const PORTAL_LINKS = {
  studentPortal2024: "https://ksglive.com/",
  studentPortalLegacy: "https://2023.ksglive.com/",
  mockInterview: "https://www.ksgindia.com/mock",
  onlineFeePortal: "/admissions/pay-fees",
  feeStructure: "/admissions/fee-structure",
} as const;

export const SeedProgramSchema = CourseProgramSchema.extend({
  route: z.string().min(1),
  feeSummary: z.string().min(1),
  durationLabel: z.string().min(1),
});

export type SeedProgram = z.infer<typeof SeedProgramSchema>;

export const SeedTestSeriesSchema = TestSeriesItemSchema.extend({
  feeNote: z.string().min(1),
});

export type SeedTestSeries = z.infer<typeof SeedTestSeriesSchema>;

const RAW_SEED_PROGRAMS: SeedProgram[] = [
  {
    slug: "gs-foundation",
    route: "/courses/gs-foundation",
    code: "GSFC",
    title: "General Studies Foundation Course (GSFC)",
    titleHi: "सामान्य अध्ययन फाउंडेशन कोर्स (GSFC)",
    category: "foundation",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 12,
    durationLabel: "9–12 months",
    feeInr: 157000,
    feeSummary: "₹1,57,000 Offline / ₹1,00,000 Online Weekend",
    mentorshipRatio: "1:25 Mentor Group",
    nextBatchDate: "15 Jan 2027",
    imageSrc: "/images/courses/gsfc.jpeg",
    summary:
      "Flagship integrated UPSC Prelims, Mains, and CSAT program anchored by Dr. A.R. Khan and senior KSG faculty across offline and weekend online tracks.",
    summaryHi:
      "डॉ. ए.आर. खान और वरिष्ठ केएसजी संकाय के मार्गदर्शन में प्रारंभिक, मुख्य परीक्षा और सीसैट की संपूर्ण एकीकृत तैयारी।",
    highlights: [
      "900+ classroom & live hybrid hours across GS I–IV and CSAT",
      "Integrated AWSDP+ daily answer writing and Prelims practice",
      "₹1,57,000 offline flagship fee; ₹1,00,000 online weekend track",
    ],
    syllabusModules: [
      {
        id: "gsfc-1",
        title: "GS Paper I — History, Art & Culture, Geography, Indian Society",
        body: "Structured NCERT-to-advanced conceptual progression with thematic map work and PYQ deconstruction.",
      },
      {
        id: "gsfc-2",
        title: "GS Paper II — Polity, Constitution, Governance & IR",
        body: "Constitutional jurisprudence, parliamentary processes, and Current Connect international affairs synthesis.",
      },
      {
        id: "gsfc-3",
        title: "GS Paper III & IV — Economy, Sci-Tech, Environment & Ethics",
        body: "Budget and Economic Survey workshops, ethical case-study drills, and dedicated CSAT reasoning labs.",
      },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "Bhopal", "Indore", "Jaipur", "Patna", "Bengaluru", "Kolkata"],
  },
  {
    slug: "kol-online",
    route: "/courses/kol-online",
    code: "KOL",
    title: "KSG Online Learning (KOL)",
    titleHi: "केएसजी ऑनलाइन लर्निंग (KOL)",
    category: "online",
    format: "online",
    medium: "bilingual",
    durationMonths: 12,
    durationLabel: "12 months",
    feeInr: 100000,
    feeSummary: "₹1,00,000 + GST",
    mentorshipRatio: "1:30 Digital Mentor",
    nextBatchDate: "20 Jan 2027",
    imageSrc: "/images/courses/kol.jpeg",
    summary:
      "Live interactive Delhi classroom broadcast via ksglive.com with recorded lecture archive, digital AWSDP+ copy evaluation, and live doubt-clearing rooms.",
    summaryHi:
      "ksglive.com पर दिल्ली कक्षाओं का लाइव इंटरैक्टिव प्रसारण, रिकॉर्डेड आर्काइव और डिजिटल उत्तर-पुस्तिका मूल्यांकन।",
    highlights: [
      "Live two-way interactive sessions synchronized with Delhi ORN",
      "48-hour digital Mains answer copy evaluation turnaround",
      "Full bilingual (English & Hindi) digital study material and Current Connect",
    ],
    syllabusModules: [
      {
        id: "kol-1",
        title: "Live GS I–IV & CSAT Digital Classroom",
        body: "Real-time classroom stream with interactive polls and faculty Q&A.",
      },
      {
        id: "kol-2",
        title: "Digital Nitya Parikshan & Current Connect",
        body: "Daily objective quizzes and monthly current affairs compendiums on student portal.",
      },
      {
        id: "kol-3",
        title: "1-on-1 Virtual Mentorship Reviews",
        body: "Scheduled fortnightly strategy and score-diagnostic calls.",
      },
    ],
    centers: ["KSG Online (KOL)"],
  },
  {
    slug: "advance-foundation",
    route: "/courses/advance-foundation",
    code: "AFC",
    title: "Advance Foundation Course (AFC)",
    titleHi: "एडवांस फाउंडेशन कोर्स (AFC)",
    category: "foundation",
    format: "offline",
    medium: "bilingual",
    durationMonths: 24,
    durationLabel: "24 months",
    feeInr: 224000,
    feeSummary: "₹2,24,000 incl. GST",
    mentorshipRatio: "1:20 Cohort Mentor",
    nextBatchDate: "02 Feb 2027",
    imageSrc: "/images/courses/afc.jpeg",
    summary:
      "Two-year undergraduate and early-starter foundation track transitioning from NCERT fundamentals to full UPSC CSE Prelims, Mains, and Interview readiness.",
    summaryHi:
      "स्नातक छात्रों के लिए 24 महीने का दो-वर्षीय कार्यक्रम जो एनसीईआरटी आधार से संपूर्ण यूपीएससी तैयारी तक ले जाता है।",
    highlights: [
      "Year 1: NEEV NCERT foundation, newspaper decoding, and analytical writing",
      "Year 2: Full GS Foundation, CSAT, and Prelims + Mains test series",
      "Comprehensive 24-month mentorship and fee coverage at ₹2,24,000 incl. GST",
    ],
    syllabusModules: [
      {
        id: "afc-1",
        title: "Phase 1 — NCERT Bridge & Analytical Reading",
        body: "Class VI–XII conceptual consolidation paired with editorial comprehension.",
      },
      {
        id: "afc-2",
        title: "Phase 2 — Core General Studies & Essay Architecture",
        body: "Full coverage of GS Papers I–IV with structured sectional evaluations.",
      },
      {
        id: "afc-3",
        title: "Phase 3 — Exam Calibration & Mock Testing",
        body: "Simulated PTS and MTS cycles with personalized board interview orientation.",
      },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "Bhopal", "Indore", "Jaipur", "Bengaluru"],
  },
  {
    slug: "pmp-mentorship",
    route: "/courses/pmp-mentorship",
    code: "PMP",
    title: "Personalized Mentorship Program (PMP)",
    titleHi: "पर्सनलाइज्ड मेंटरशिप प्रोग्राम (PMP)",
    category: "mentorship",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 8,
    durationLabel: "8 months (20+ sessions/month)",
    feeInr: 68000,
    feeSummary: "1-on-1 mentorship & 20+ sessions/month",
    mentorshipRatio: "1:1 Dedicated Mentor",
    nextBatchDate: "10 Jan 2027",
    imageSrc: "/images/courses/pmp.jpeg",
    summary:
      "High-touch 1-on-1 mentorship track featuring 20+ structured sessions per month, diagnostic attempt audits, and personalized target calibration for rank improvement.",
    summaryHi:
      "प्रति माह 20+ सत्रों और 1-ऑन-1 व्यक्तिगत मेंटरशिप के साथ रैंक सुधार और मुख्य परीक्षा दक्षता कार्यक्रम।",
    highlights: [
      "Dedicated 1-on-1 mentorship with 20+ guided sessions every month",
      "Attempt-wise Prelims accuracy & Mains marks gap diagnostics",
      "Line-by-line Mains answer enrichment and Essay clinic",
    ],
    syllabusModules: [
      {
        id: "pmp-1",
        title: "Diagnostic Gap Mapping & Custom Timetable",
        body: "Subject-by-subject audit of prior scores and elimination accuracy.",
      },
      {
        id: "pmp-2",
        title: "20+ Monthly Mentor Touchpoints & Value Addition",
        body: "Weekly targets, constitutional case integration, and committee citations.",
      },
      {
        id: "pmp-3",
        title: "Simulated Prelims & Mains Score Calibration",
        body: "Time-bound testing followed by 1-on-1 debrief sessions.",
      },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "KSG Online (KOL)"],
  },
  {
    slug: "awsdp-plus",
    route: "/courses/awsdp-plus",
    code: "AWSDP+",
    title: "AWSDP+ Daily Answer Writing Program",
    titleHi: "AWSDP+ दैनिक उत्तर लेखन कार्यक्रम",
    category: "mentorship",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 6,
    durationLabel: "6 months (Daily Answer Writing)",
    feeInr: 14500,
    feeSummary: "Daily answer writing & 48h evaluation",
    mentorshipRatio: "48h Copy Evaluation",
    nextBatchDate: "Rolling Monday Intake",
    imageSrc: "/images/courses/awsdp.jpeg",
    summary:
      "Daily structured Mains answer writing and skill development program delivering model synopses and 48-hour mentor evaluation across GS I–IV and Essay.",
    summaryHi:
      "जीएस I–IV और निबंध के लिए 48 घंटे में उत्तर-पुस्तिका मूल्यांकन और मॉडल सिनॉप्सिस के साथ दैनिक उत्तर लेखन कार्यक्रम।",
    highlights: [
      "Daily answer writing prompts mapped to UPSC Mains directives",
      "48-hour evaluated copy return with actionable structural feedback",
      "Weekly live answer-deconstruction clinics in English & Hindi",
    ],
    syllabusModules: [
      {
        id: "awsdp-1",
        title: "Module 1 — Directive Mastery & Time Budgeting",
        body: "Precision structuring for 10-marker (7-minute) and 15-marker (11-minute) Mains answers.",
      },
      {
        id: "awsdp-2",
        title: "Module 2 — Interdisciplinary GS I–IV Enrichment",
        body: "Integrating data tables, diagrams, NITI Aayog metrics, and Supreme Court judgments.",
      },
      {
        id: "awsdp-3",
        title: "Module 3 — Simulated Half & Full Mains Papers",
        body: "Progressive scaling from daily prompts to 20-question exam simulations.",
      },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "Jaipur", "Bhopal", "Indore", "KSG Online (KOL)"],
  },
  {
    slug: "neev-ncert",
    route: "/courses/neev-ncert",
    code: "NEEV",
    title: "NEEV — Class VI–XII NCERT Foundation",
    titleHi: "नींव — कक्षा 6 से 12 एनसीईआरटी फाउंडेशन",
    category: "ncert",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 4,
    durationLabel: "4 months (Class VI–XII NCERT)",
    feeInr: 24000,
    feeSummary: "Class VI–XII NCERT conceptual mastery",
    mentorshipRatio: "1:35 Batch Mentor",
    nextBatchDate: "25 Jan 2027",
    imageSrc: "/images/courses/test-series.jpeg",
    summary:
      "Intensive Class VI–XII NCERT synthesis program building core conceptual vocabulary and UPSC statement-based MCQ precision for beginners.",
    summaryHi:
      "शुरुआती अभ्यर्थियों के लिए कक्षा 6 से 12 तक की एनसीईआरटी पुस्तकों का समग्र और अवधारणात्मक अध्ययन।",
    highlights: [
      "Line-by-line synthesis of Class VI–XII NCERT textbooks",
      "Chapter-wise linkage with UPSC Prelims & Mains PYQs",
      "Bilingual concept workbooks and weekly checkpoint tests",
    ],
    syllabusModules: [
      {
        id: "neev-1",
        title: "History, Art & Indian Polity NCERT Core",
        body: "Chronological historical frameworks and constitutional foundations.",
      },
      {
        id: "neev-2",
        title: "Geography & Macroeconomics NCERT Synthesis",
        body: "Physical geography processes, Indian mapping, and macro indicators.",
      },
      {
        id: "neev-3",
        title: "General Science & NCERT Testing",
        body: "Applied science fundamentals paired with objective and short-answer drills.",
      },
    ],
    centers: ["Delhi ORN", "Bhopal", "Patna", "Kolkata", "KSG Online (KOL)"],
  },
  {
    slug: "pt-shala",
    route: "/courses/pt-shala",
    code: "PT-SHALA",
    title: "PT-Shala Prelims Readiness Program",
    titleHi: "पीटी-शाला प्रारंभिक परीक्षा विशेष कार्यक्रम",
    category: "foundation",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 4,
    durationLabel: "4 months",
    feeInr: 18000,
    feeSummary: "₹18,000 (Offline + KOL Online)",
    mentorshipRatio: "1:30 Prelims Mentor",
    nextBatchDate: "01 Feb 2027",
    imageSrc: "/images/courses/test-series.jpeg",
    summary:
      "Focused Prelims crash and test-calibration program combining core static revision, 18-month current affairs, and CSAT accuracy workshops.",
    summaryHi:
      "स्टैटिक विषयों के त्वरित पुनरीक्षण, समसामयिकी और सीसैट सटीकता पर केंद्रित प्रारंभिक परीक्षा कार्यक्रम।",
    highlights: [
      "High-yield revision of Polity, Economy, Environment & Modern History",
      "Elimination-technique and statement-trap workshops",
      "Integrated CSAT comprehension and quantitative drills",
    ],
    syllabusModules: [
      {
        id: "pt-1",
        title: "Static Core High-Yield Revision",
        body: "Targeted coverage of recurrent UPSC Prelims themes.",
      },
      {
        id: "pt-2",
        title: "Current Affairs & Government Schemes Sprint",
        body: "18-month PIB, indices, and environmental conventions digest.",
      },
      {
        id: "pt-3",
        title: "Full-Length Prelims & CSAT Simulators",
        body: "Timed mock papers with percentile analytics.",
      },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "Bhopal", "Indore", "KSG Online (KOL)"],
  },
  {
    slug: "nitya-parikshan",
    route: "/courses/nitya-parikshan",
    code: "NITYA",
    title: "Nitya Parikshan Daily Assessment Track",
    titleHi: "नित्य परीक्षण दैनिक अभ्यास कार्यक्रम",
    category: "mentorship",
    format: "online",
    medium: "bilingual",
    durationMonths: 6,
    durationLabel: "6 months",
    feeInr: 6000,
    feeSummary: "₹6,000 (Daily Online Practice)",
    mentorshipRatio: "Daily Automated + Mentor Review",
    nextBatchDate: "Daily Open Enrollment",
    imageSrc: "/images/courses/awsdp.jpeg",
    summary:
      "Consistent daily Prelims MCQ and short Mains prompt assessment track engineered to maintain revision momentum across the UPSC calendar.",
    summaryHi:
      "दैनिक प्रारंभिक एमसीक्यू और मुख्य परीक्षा प्रश्नों के माध्यम से निरंतर अभ्यास और स्व-मूल्यांकन कार्यक्रम।",
    highlights: [
      "Daily curated Prelims MCQs mapped to NCERT and Current Connect",
      "Weekly cumulative leaderboard and accuracy trend tracking",
      "Bilingual explanatory notes for every question",
    ],
    syllabusModules: [
      {
        id: "nitya-1",
        title: "Daily Static + Current MCQ Drills",
        body: "10–15 UPSC-grade multi-statement questions every morning.",
      },
      {
        id: "nitya-2",
        title: "Weekend Consolidation Assessments",
        body: "Subject-wise cumulative tests reviewing the week's topics.",
      },
      {
        id: "nitya-3",
        title: "Performance Analytics & Error Log",
        body: "Topic-level accuracy breakdown to eliminate negative marking.",
      },
    ],
    centers: ["KSG Online (KOL)"],
  },
  {
    slug: "cbop",
    route: "/courses/cbop",
    code: "CBOP",
    title: "CBOP — Competency-Based Output Program",
    titleHi: "सीबीओपी — दक्षता आधारित आउटपुट कार्यक्रम",
    category: "mentorship",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 5,
    durationLabel: "5 months",
    feeInr: 25000,
    feeSummary: "₹25,000 (Outcome-Driven Sprint)",
    mentorshipRatio: "1:15 Output Mentor",
    nextBatchDate: "12 Feb 2027",
    imageSrc: "/images/courses/pmp.jpeg",
    summary:
      "Outcome-oriented Mains and Prelims consolidation module converting passive reading into exam-ready articulation, diagrams, and crisp recall.",
    summaryHi:
      "अध्ययन को सटीक उत्तर लेखन और परीक्षा-तैयार आउटपुट में बदलने वाला दक्षता-आधारित प्रशिक्षण कार्यक्रम।",
    highlights: [
      "Structured output drills bridging static notes to Mains articulation",
      "Weekly competency benchmarks across GS I–IV",
      "Personalized mentor feedback on presentation and structure",
    ],
    syllabusModules: [
      {
        id: "cbop-1",
        title: "Concept-to-Output Translation Labs",
        body: "Converting dense reading notes into crisp 150-word and 250-word frameworks.",
      },
      {
        id: "cbop-2",
        title: "Cross-Paper Case & Data Integration",
        body: "Building a reusable bank of examples, committees, and maps.",
      },
      {
        id: "cbop-3",
        title: "Timed Competency Evaluations",
        body: "Sectional and full-length timed drills with mentor scoring.",
      },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "KSG Online (KOL)"],
  },
  {
    slug: "prayas-ksg-mppsc",
    route: "/courses/prayas-ksg-mppsc",
    code: "PRAYAS",
    title: "Prayas — KSG MPPSC Integrated Program",
    titleHi: "प्रयास — केएसजी एमपीपीएससी एकीकृत कार्यक्रम",
    category: "foundation",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 10,
    durationLabel: "10 months",
    feeInr: 45000,
    feeSummary: "₹45,000 (Bhopal, Indore & Online)",
    mentorshipRatio: "1:25 State PCS Mentor",
    nextBatchDate: "28 Jan 2027",
    imageSrc: "/images/courses/prayas_sq.jpg",
    summary:
      "Dedicated Madhya Pradesh PSC (MPPSC) Prelims, Mains, and Interview preparation anchored by KSG Bhopal and Indore centers with UPSC-grade rigor.",
    summaryHi:
      "केएसजी भोपाल और इंदौर केंद्रों के मार्गदर्शन में एमपीपीएससी प्रारंभिक, मुख्य परीक्षा और साक्षात्कार की संपूर्ण तैयारी।",
    highlights: [
      "Complete MP-specific GK, geography, economy, and polity coverage",
      "MPPSC Mains paper-wise answer writing and model synopses",
      "Bilingual classroom delivery at Bhopal, Indore, and KOL Online",
    ],
    syllabusModules: [
      {
        id: "prayas-1",
        title: "MPPSC Prelims GS & CSAT Core",
        body: "Madhya Pradesh heritage, tribes, economy, and national GS alignment.",
      },
      {
        id: "prayas-2",
        title: "MPPSC Mains Paper I–VI Answer Writing",
        body: "3-marker, 5-marker, and 11-marker precision writing clinics.",
      },
      {
        id: "prayas-3",
        title: "State Services Mock Interview Panel",
        body: "Profile-based mock boards led by senior mentors.",
      },
    ],
    centers: ["Bhopal", "Indore", "KSG Online (KOL)"],
  },
  {
    slug: "pyqs-with-dr-a-r-khan",
    route: "/courses/pyqs-with-dr-a-r-khan",
    code: "PYQ-ARK",
    title: "PYQs with Dr. A.R. Khan",
    titleHi: "डॉ. ए.आर. खान के साथ PYQs विश्लेषण",
    category: "mentorship",
    format: "online",
    medium: "bilingual",
    durationMonths: 3,
    durationLabel: "3 months",
    feeInr: 12000,
    feeSummary: "₹12,000 (Signature Seminar Series)",
    mentorshipRatio: "Masterclass by Dr. A.R. Khan",
    nextBatchDate: "08 Feb 2027",
    imageSrc: "/images/courses/gsfc.jpeg",
    summary:
      "Signature analytical series by KSG Founder Dr. A.R. Khan decoding 10+ years of UPSC Prelims and Mains Previous Year Questions to uncover examiner intent.",
    summaryHi:
      "केएसजी संस्थापक डॉ. ए.आर. खान द्वारा विगत 10+ वर्षों के यूपीएससी प्रश्नों और परीक्षक की सोच का गहन विश्लेषण।",
    highlights: [
      "Direct PYQ deconstruction led by Dr. A.R. Khan",
      "Trend analysis across UPSC Prelims traps and Mains themes",
      "Downloadable annotated PYQ workbooks in English & Hindi",
    ],
    syllabusModules: [
      {
        id: "pyq-1",
        title: "UPSC Prelims Pattern & Statement Logic",
        body: "Decoding framing shifts across Polity, Economy, and Environment PYQs.",
      },
      {
        id: "pyq-2",
        title: "Mains Directive & Theme Recurrence",
        body: "Mapping multi-year Mains questions to high-value syllabus nodes.",
      },
      {
        id: "pyq-3",
        title: "Live Strategy & Doubt Synthesis",
        body: "Interactive Q&A translating PYQ insights into daily revision.",
      },
    ],
    centers: ["KSG Online (KOL)", "Delhi ORN"],
  },
];

export const SEED_PROGRAMS: SeedProgram[] = z.array(SeedProgramSchema).parse(RAW_SEED_PROGRAMS);

// Ensure structural compatibility with CourseProgram[]
export const SEED_PROGRAMS_AS_COURSES: CourseProgram[] = SEED_PROGRAMS;

const RAW_SEED_TEST_SERIES: SeedTestSeries[] = [
  {
    id: "pts-2027",
    title: "KSG Prelims Test Series (PTS)",
    stage: "Prelims PTS",
    medium: "bilingual",
    totalTests: 32,
    mode: "Offline + KOL Online",
    startDate: "18 Jan 2027",
    feeInr: 12000,
    feeNote: "₹12,000 (incl. detailed bilingual explanations & All-India ranking)",
    evaluationSla: "Instant All-India Ranking & Detailed Explanations",
  },
  {
    id: "mts-2027",
    title: "KSG Mains Test Series (MTS)",
    stage: "Mains MTS",
    medium: "bilingual",
    totalTests: 20,
    mode: "Offline + Digital Upload",
    startDate: "25 Jan 2027",
    feeInr: 28000,
    feeNote: "₹28,000 (incl. 48h faculty evaluation & 1-on-1 debrief)",
    evaluationSla: "48-Hour Faculty Evaluation + 1-on-1 Review",
  },
  {
    id: "integrated-pts-mts-2027",
    title: "Integrated Prelims + Mains Test Series (PTS + MTS)",
    stage: "Mains MTS",
    medium: "bilingual",
    totalTests: 52,
    mode: "Offline + KOL Online",
    startDate: "18 Jan 2027",
    feeInr: 30000,
    feeNote: "₹30,000 (Combined PTS + MTS bundle)",
    evaluationSla: "Instant Prelims Analytics + 48-Hour Mains Copy Audit",
  },
  {
    id: "awsdp-plus",
    title: "AWSDP+ Daily Answer Writing Sprint",
    stage: "AWSDP+ Daily",
    medium: "bilingual",
    totalTests: 120,
    mode: "Daily Hybrid",
    startDate: "Rolling Monday Intake",
    feeInr: 14500,
    feeNote: "₹14,500 (Daily Mains answer writing & model synopses)",
    evaluationSla: "Daily Mentor Rubric & Model Synopsis (EN/HI)",
  },
  {
    id: "opt-psir-soc-geo",
    title: "Optional Test Series — PSIR / Sociology / Geography",
    stage: "Optional",
    medium: "en",
    totalTests: 14,
    mode: "Offline + KOL Online",
    startDate: "05 Feb 2027",
    feeInr: 40000,
    feeNote: "₹40,000 + GST (PSIR, Sociology, Geography full mentorship & tests)",
    evaluationSla: "72-Hour Subject Specialist Audit",
  },
  {
    id: "opt-history",
    title: "Optional Test Series — History",
    stage: "Optional",
    medium: "bilingual",
    totalTests: 12,
    mode: "Offline + KOL Online",
    startDate: "05 Feb 2027",
    feeInr: 20000,
    feeNote: "₹20,000 + GST (History Paper I & II map + historiography drills)",
    evaluationSla: "72-Hour History Faculty Evaluation",
  },
];

export const SEED_TEST_SERIES: SeedTestSeries[] = z
  .array(SeedTestSeriesSchema)
  .parse(RAW_SEED_TEST_SERIES);

export const SEED_TEST_SERIES_ITEMS: TestSeriesItem[] = SEED_TEST_SERIES;
