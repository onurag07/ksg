import type { AccordionItemData } from "@/components/ui/AccordionGroup";

export interface EditorialHighlight {
  badge: string;
  title: string;
  description: string;
}

export interface EditorialModule {
  title: string;
  meta: string;
  details: string;
}

export interface EditorialTable {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export interface EditorialLink {
  label: string;
  href: string;
}

export interface EditorialPageData {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  heroCtaLabel: string;
  heroCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageFrame?: "thumb" | "portrait";
  portalLink?: EditorialLink;
  secondaryPortalLink?: EditorialLink;
  asideEyebrow?: string;
  asideTitle?: string;
  asideSummary?: string;
  asideMeta?: string[];
  highlightsHeading?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  highlights: EditorialHighlight[];
  modulesHeading?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  modules: EditorialModule[];
  table?: EditorialTable;
  faqsHeading?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  faqs: Array<AccordionItemData & { defaultOpen?: boolean }>;
  ctaBanner?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
}

export const PT_SHALA_DATA: EditorialPageData = {
  slug: "pt-shala",
  eyebrow: "PRELIMS PRACTICE · NITYA PARIKSHAN",
  title: "PT Shala",
  subtitle:
    "Daily UPSC Prelims discipline combining Nitya Parikshan micro-tests, subject-wise MCQ drills, CSAT comprehension checkpoints, and performance calibration on KSG Live.",
  badge: "Daily Prelims Micro-Tests",
  heroCtaLabel: "Explore Test Series & PT Shala",
  heroCtaHref: "/test-series",
  secondaryCtaLabel: "Book Free Counseling",
  secondaryCtaHref: "/contact",
  imageSrc: "/images/courses/test-series.jpeg",
  imageAlt: "PT Shala Prelims Micro-Tests and Nitya Parikshan",
  imageFrame: "thumb",
  portalLink: {
    label: "Open Student Portal (ksglive.com)",
    href: "https://ksglive.com/",
  },
  secondaryPortalLink: {
    label: "KSG Mock & Assessment Portal",
    href: "https://www.ksgindia.com/mock",
  },
  asideEyebrow: "PORTAL & PRACTICE ACCESS",
  asideTitle: "Nitya Parikshan + Prelims Drills",
  asideSummary:
    "Daily 20-question static-plus-current Prelims checkpoints synced with KSG classroom and KOL Online schedules.",
  asideMeta: [
    "Daily 20-MCQ Nitya Parikshan",
    "Weekly Sectional & Full-Length Prelims",
    "Bilingual EN / हिन्दी Explanations",
  ],
  highlightsHeading: {
    eyebrow: "PROGRAM ARCHITECTURE",
    title: "How PT Shala Builds Prelims Accuracy",
    subtitle:
      "Structured daily testing eliminates passive reading and sharpens elimination accuracy under UPSC exam pressure.",
  },
  highlights: [
    {
      badge: "NITYA PARIKSHAN",
      title: "Daily 20-Minute Objective Checkpoint",
      description:
        "Attempt curated daily Prelims questions aligned with NCERT foundations, standard references, and Current Connect news analysis.",
    },
    {
      badge: "CSAT & GS SYNC",
      title: "Balanced GS Paper I & CSAT Readiness",
      description:
        "Weekly comprehension, logical reasoning, and quantitative aptitude sets ensure CSAT never becomes a late-stage bottleneck.",
    },
    {
      badge: "ANALYTICS",
      title: "Error-Log & Elimination Calibration",
      description:
        "Track accuracy across conceptual, factual, and statement-pair UPSC question formats with instant detailed solutions on ksglive.com.",
    },
  ],
  modulesHeading: {
    eyebrow: "MODULE BREAKDOWN",
    title: "Subject-Wise PT Shala Practice Tracks",
    subtitle:
      "Four rotating practice pillars cover the entire UPSC Civil Services Prelims syllabus across the academic calendar.",
  },
  modules: [
    {
      title: "Indian Polity, Governance & Economy Drills",
      meta: "Mon & Tue · Static + Budget & Economic Survey",
      details:
        "Constitutional articles, parliamentary procedures, RBI monetary tools, fiscal indicators, and government schemes tested through statement-based MCQs.",
    },
    {
      title: "Geography, Environment & Science-Tech",
      meta: "Wed & Thu · Mapping + Ecology + Emerging Tech",
      details:
        "Climatology, Indian river systems, protected areas, international conventions, biotechnology, and space missions with map-linked questions.",
    },
    {
      title: "History, Art & Culture Sprints",
      meta: "Fri · Ancient, Medieval, Modern & Heritage",
      details:
        "Chronology, architectural styles, socio-religious reform movements, and freedom struggle milestones anchored in primary NCERT sources.",
    },
    {
      title: "CSAT Qualifying & Full-Length Simulators",
      meta: "Weekend · Paper I + Paper II (CSAT)",
      details:
        "Timed 100-question GS simulators paired with 80-question CSAT papers replicating UPSC negative-marking ratios and difficulty curves.",
    },
  ],
  table: {
    eyebrow: "WEEKLY CADENCE",
    title: "PT Shala & Nitya Parikshan Weekly Schedule",
    subtitle:
      "Available across all 8 KSG campuses in offline OMR mode and nationwide through KSG Live.",
    headers: ["Day", "Track Component", "Question Format", "Delivery Mode"],
    rows: [
      ["Monday – Friday", "Nitya Parikshan Daily Micro-Test", "20 MCQs (Static + Current)", "ksglive.com & Classroom"],
      ["Wednesday", "CSAT Comprehension & Quant Clinic", "25 Timed Passages & Reasoning", "Online & Offline Sheet"],
      ["Saturday", "Sectional Prelims Revision Test", "50–100 Subject MCQs", "OMR + Portal Analytics"],
      ["Sunday", "All-India Prelims Open Simulator", "100 GS + 80 CSAT Questions", "8 Campuses & ksglive.com"],
    ],
  },
  faqs: [
    {
      id: "pt-shala-what",
      title: "What is PT Shala and how does it work with Nitya Parikshan?",
      body: "PT Shala is KSG India's structured Prelims practice ecosystem combining daily Nitya Parikshan micro-tests with weekly sectional and full-length Prelims GS and CSAT simulators on ksglive.com and across offline centers.",
      defaultOpen: true,
    },
    {
      id: "pt-shala-medium",
      title: "Are PT Shala tests and explanations available in Hindi medium?",
      body: "Yes. Both question papers and detailed analytical explanations are published in English and हिन्दी (Hindi) so bilingual aspirants can practice without language friction.",
    },
    {
      id: "pt-shala-portal",
      title: "Where do enrolled students access PT Shala and mock assessments?",
      body: "Students log into https://ksglive.com/ for daily Nitya Parikshan drills and scorecards, while Personality Test and special mock registrations are hosted via https://www.ksgindia.com/mock.",
    },
    {
      id: "pt-shala-enroll",
      title: "Is PT Shala included in GSFC and Test Series programs?",
      body: "Yes. Nitya Parikshan and core PT Shala modules are integrated into GSFC, AFC, KOL Online, and standalone Prelims Test Series cohorts.",
    },
  ],
  ctaBanner: {
    eyebrow: "START DAILY PRELIMS PRACTICE",
    title: "Pair PT Shala with Full-Length Prelims & Mains Test Series",
    subtitle:
      "Speak with a KSG academic counselor at 9654376543 or explore the complete Prelims + AWSDP+ Test Series calendar.",
    primaryLabel: "View Test Series Calendar",
    primaryHref: "/test-series",
    secondaryLabel: "Apply for Admission",
    secondaryHref: "/admissions",
  },
};

export const MAINS_2025_DATA: EditorialPageData = {
  slug: "mains-2025",
  eyebrow: "UPSC MAINS STRATEGY · AWSDP+",
  title: "Mains 2025",
  subtitle:
    "Focused UPSC Civil Services Mains preparation driven by AWSDP+ daily answer writing, 48-hour copy evaluation, GS Papers I–IV enrichment, and Philosophical Essay workshops.",
  badge: "AWSDP+ & 48-Hr Evaluation",
  heroCtaLabel: "Enroll in Mains AWSDP+",
  heroCtaHref: "/admissions",
  secondaryCtaLabel: "Explore Test Series & AWSDP+",
  secondaryCtaHref: "/test-series",
  imageSrc: "/images/courses/awsdp.jpeg",
  imageAlt: "KSG Mains 2025 AWSDP+ Answer Writing Program",
  imageFrame: "thumb",
  portalLink: {
    label: "Submit Copies via ksglive.com",
    href: "https://ksglive.com/",
  },
  asideEyebrow: "MAINS EVALUATION STANDARD",
  asideTitle: "48-Hour Evaluated Feedback",
  asideSummary:
    "Every AWSDP+ and Mains Test Series script is evaluated within 48 hours with directive-word audits, diagrams, and topper benchmarks.",
  asideMeta: [
    "GS Papers I, II, III, IV + Essay",
    "7-Minute Answer Structuring",
    "1-on-1 Mentor Copy Discussions",
  ],
  highlightsHeading: {
    eyebrow: "MAINS SCORE MULTIPLIERS",
    title: "Three Pillars of KSG Mains 2025 Preparation",
    subtitle:
      "Convert General Studies knowledge into crisp, examiner-ready answers across all four GS papers and the Essay paper.",
  },
  highlights: [
    {
      badge: "AWSDP+",
      title: "Daily Answer Writing Skill Development",
      description:
        "Build writing speed and structured clarity for 10-marker (150 words) and 15-marker (250 words) UPSC questions under realistic time constraints.",
    },
    {
      badge: "48-HOUR SLA",
      title: "Line-by-Line Evaluation & Mentor Review",
      description:
        "Receive annotated feedback covering introduction precision, subheadings, committee/data citations, flowcharts, and balanced conclusions within 48 hours.",
    },
    {
      badge: "GS I–IV + ESSAY",
      title: "Integrated Content Enrichment & Ethics",
      description:
        "Targeted value-addition handouts for GS II governance, GS III economy/security, GS IV Ethics case studies, and philosophical Essay frameworks.",
    },
  ],
  modulesHeading: {
    eyebrow: "CURRICULUM TRACKS",
    title: "Paper-Wise Mains 2025 Execution Plan",
    subtitle:
      "Synchronized writing modules ensure equal scoring momentum across GS Papers I–IV and Essay.",
  },
  modules: [
    {
      title: "AWSDP+ Daily Answer Writing Sprint",
      meta: "5 Days/Week · 2–4 Questions Daily",
      details:
        "Progressive practice moving from foundational directive-word mastery (Critically Examine, Elucidate, Discuss) to full 20-question 3-hour endurance.",
    },
    {
      title: "GS Paper I, II & III Value-Addition Labs",
      meta: "Syllabus + Current Connect Linkage",
      details:
        "Curated Supreme Court judgments, NITI Aayog indicators, Economic Survey tables, and international relations frameworks ready for immediate exam recall.",
    },
    {
      title: "GS Paper IV — Ethics, Integrity & Case Studies",
      meta: "Theory + Applied Administrative Dilemmas",
      details:
        "Structured stakeholder matrices, administrative thinker quotes, and real-world governance case studies designed to push Ethics scores into the top bracket.",
    },
    {
      title: "Essay Mastery & Brainstorming Clinics",
      meta: "Philosophical + Socio-Economic Themes",
      details:
        "Practice crafting multi-dimensional, coherent 1,000–1,200 word essays using historical, ethical, constitutional, and global perspectives.",
    },
  ],
  table: {
    eyebrow: "MAINS TRACKS",
    title: "Mains 2025 & AWSDP+ Program Comparison",
    subtitle:
      "Choose between daily skill-building (AWSDP+) and full-length Mains simulation cohorts in English or हिन्दी.",
    headers: ["Program Track", "Writing Cadence", "Evaluation Turnaround", "Mentorship Support"],
    rows: [
      ["AWSDP+ Daily Answer Writing", "Daily 2–4 Mains Questions", "Within 48 Hours", "Weekly Mentor Copy Clinic"],
      ["Mains Full-Length Test Series", "12 Sectional + 8 Full Tests", "Within 48 Hours", "1-on-1 Post-Test Feedback"],
      ["Ethics & Essay Booster", "8 Ethics + 6 Essay Papers", "Detailed Rubric Annotations", "Faculty Discussion Sessions"],
      ["Integrated GSFC / PMP Mains", "Year-Round AWSDP+ Included", "Within 48 Hours", "1:10 to 1:25 Mentor Cohort"],
    ],
  },
  faqs: [
    {
      id: "mains-awsdp",
      title: "What makes KSG AWSDP+ effective for UPSC Mains 2025?",
      body: "AWSDP+ (Answer Writing Skill Development Programme Plus) combines daily timed answer writing with 48-hour copy evaluation, model frameworks, and mentor feedback so aspirants fix structural flaws continuously rather than only before the exam.",
      defaultOpen: true,
    },
    {
      id: "mains-online",
      title: "Can outstation aspirants join Mains 2025 and AWSDP+ online?",
      body: "Yes. Aspirants across India upload scanned handwritten answer scripts on ksglive.com and receive evaluated PDFs plus live mentor review sessions within 48 hours.",
    },
    {
      id: "mains-essay",
      title: "Are GS Paper IV Ethics and Essay covered in Mains 2025?",
      body: "Yes. Both GS Paper IV (including Section A theory and Section B case studies) and Essay workshops are integral parts of the Mains 2025 and AWSDP+ roadmap.",
    },
    {
      id: "mains-counseling",
      title: "How do I get my previous Mains copies reviewed before enrolling?",
      body: "Book a free counseling session via /contact or call helpline 9654376543 to schedule an academic review of your sample answers with a KSG mentor.",
    },
  ],
  ctaBanner: {
    eyebrow: "WRITE EVERY DAY, IMPROVE EVERY WEEK",
    title: "Join KSG AWSDP+ & Mains 2025 Mentorship",
    subtitle:
      "Reserve your offline campus seat or KOL Online evaluation slot through the Admissions portal.",
    primaryLabel: "Apply for Mains 2025",
    primaryHref: "/admissions",
    secondaryLabel: "Book Free Counseling",
    secondaryHref: "/contact",
  },
};

export const PYQS_KHAN_DATA: EditorialPageData = {
  slug: "pyqs-with-dr-a-r-khan",
  eyebrow: "PREVIOUS-YEAR QUESTION DECODING",
  title: "PYQs with Dr. A.R. Khan",
  subtitle:
    "Ten-year UPSC Civil Services Prelims and Mains previous-year question (PYQ) decoding sessions personally led by Dr. A.R. Khan to reveal examiner intent, recurring syllabus themes, and what not to study.",
  badge: "10-Year PYQ Masterclasses",
  heroCtaLabel: "Explore GS Foundation (GSFC)",
  heroCtaHref: "/courses/gs-foundation",
  secondaryCtaLabel: "About Dr. A.R. Khan",
  secondaryCtaHref: "/about",
  imageSrc: "/images/site/dr-khan-in.jpg",
  imageAlt: "Dr. A.R. Khan, Founder and Chief Mentor of KSG India",
  imageFrame: "portrait",
  portalLink: {
    label: "Watch PYQ Archives on ksglive.com",
    href: "https://ksglive.com/",
  },
  asideEyebrow: "CHIEF MENTOR SERIES",
  asideTitle: "Dr. A.R. Khan on PYQ Mastery",
  asideSummary:
    "Decode 10 years of UPSC Prelims and Mains PYQs to distinguish core examiner priorities from low-yield clutter.",
  asideMeta: [
    "10-Year Prelims & Mains PYQs",
    "Directive-Word & Option Logic",
    "Bilingual Classroom & KOL Access",
  ],
  highlightsHeading: {
    eyebrow: "WHY PYQS COME FIRST",
    title: "How Dr. A.R. Khan Uses PYQs as the UPSC Compass",
    subtitle:
      "Previous-year questions are the most reliable primary document issued by UPSC to calibrate reading depth and answer structure.",
  },
  highlights: [
    {
      badge: "WHAT NOT TO STUDY",
      title: "Eliminate Low-Yield Reading Hours",
      description:
        "Audit 10 years of UPSC questions to identify exact conceptual depth required in NCERTs, standard textbooks, and current affairs.",
    },
    {
      badge: "OPTION LOGIC",
      title: "Decode Prelims Trap Patterns",
      description:
        "Understand how UPSC frames extreme qualifiers, pair-matching options, and applied conceptual twists across Polity, Economy, and Environment.",
    },
    {
      badge: "MAINS DIRECTIVES",
      title: "Master 10- & 15-Marker Framing",
      description:
        "Learn how Dr. A.R. Khan dissects multi-part Mains PYQs into crisp sub-questions with balanced constitutional and policy dimensions.",
    },
  ],
  modulesHeading: {
    eyebrow: "10-YEAR PYQ SERIES",
    title: "Four Focused PYQ Decoding Modules",
    subtitle:
      "Each module pairs previous-year UPSC questions with evolving conceptual expectations and model answer outlines.",
  },
  modules: [
    {
      title: "10-Year Prelims GS & CSAT PYQ Audit",
      meta: "2015–2024 UPSC Prelims Papers",
      details:
        "Theme-wise breakdown of Polity, Economy, History, Geography, Environment, and Science-Tech questions plus CSAT passage comprehension patterns.",
    },
    {
      title: "GS Paper I & II Mains PYQ Deconstruction",
      meta: "Society, Geography, Polity & IR",
      details:
        "Trace how static historical/geographical concepts intersect with contemporary governance, federalism, and India's neighborhood diplomacy.",
    },
    {
      title: "GS Paper III Economy, Sci-Tech & Security PYQs",
      meta: "Data-Backed Policy Answers",
      details:
        "Analyze recurring UPSC focus areas across inclusive growth, agricultural marketing, climate resilience, and cyber/border security.",
    },
    {
      title: "GS Paper IV Ethics & Essay Theme Mapping",
      meta: "Philosophical & Administrative Evolution",
      details:
        "Examine a decade of Ethics theory questions, administrative case studies, and abstract Essay prompts under Dr. A.R. Khan's mentorship.",
    },
  ],
  table: {
    eyebrow: "PYQ COVERAGE MATRIX",
    title: "10-Year UPSC Previous-Year Question Framework",
    subtitle:
      "Integrated into KSG foundation classrooms, PMP mentorship clinics, and KOL Online revision modules.",
    headers: ["Exam Stage", "Years Covered", "Focus Area", "Key Deliverable"],
    rows: [
      ["UPSC Prelims GS I", "Last 10 Years", "Concept Depth & Statement Pairs", "Theme Frequency & Trap Matrix"],
      ["UPSC Prelims CSAT", "Last 10 Years", "Inference Passages & Quant Speed", "Section Selection Playbook"],
      ["UPSC Mains GS I–III", "Last 10 Years", "Directive Words & Multi-Part Framing", "150/250-Word Model Skeletons"],
      ["UPSC Mains GS IV & Essay", "Last 10 Years", "Ethical Frameworks & Philosophical Flow", "Thinker & Case-Study Compendium"],
    ],
  },
  faqs: [
    {
      id: "pyq-khan-who",
      title: "Who leads the PYQs with Dr. A.R. Khan sessions?",
      body: "The flagship PYQ strategy clinics are led personally by KSG Founder & Chief Mentor Dr. A.R. Khan alongside senior subject specialists to align Prelims and Mains preparation with actual UPSC trends.",
      defaultOpen: true,
    },
    {
      id: "pyq-years",
      title: "How many years of UPSC previous-year questions are analyzed?",
      body: "Sessions systematically cover the last 10 years of UPSC Civil Services Prelims (GS I and CSAT) and Mains (GS Papers I–IV and Essay) papers, categorized by topic and recurring concept.",
    },
    {
      id: "pyq-beginners",
      title: "Should beginners attend PYQ decoding before finishing the syllabus?",
      body: "Yes. Analyzing PYQs early teaches aspirants what to study and what not to study, ensuring NCERT and core textbook reading stays exam-focused from Day 1.",
    },
    {
      id: "pyq-access",
      title: "How can I join upcoming PYQ workshops at KSG?",
      body: "PYQ modules are included in GSFC, AFC, PMP, and KOL Online batches; open-session schedules are also shared through /contact and helpline 9654376543.",
    },
  ],
  ctaBanner: {
    eyebrow: "STUDY WITH CLARITY",
    title: "Build Your Preparation Around UPSC PYQs & Specialist Mentorship",
    subtitle:
      "Explore KSG's flagship GS Foundation Course (GSFC) or connect with an academic counselor to plan your attempt.",
    primaryLabel: "Explore GSFC Foundation",
    primaryHref: "/courses/gs-foundation",
    secondaryLabel: "Book Free Counseling",
    secondaryHref: "/contact",
  },
};

export const CAREER_DATA: EditorialPageData = {
  slug: "career",
  eyebrow: "JOIN THE KSG ACADEMIC MISSION",
  title: "Careers at KSG India",
  subtitle:
    "Shape India's next generation of civil servants alongside Dr. A.R. Khan. KSG India welcomes applications from UPSC Subject Faculty, Academic Mentors, Content & Evaluation Reviewers, and Campus Counselors across 8 cities.",
  badge: "8 Cities & KOL Online",
  heroCtaLabel: "Apply via Counseling & HR Desk",
  heroCtaHref: "/contact",
  secondaryCtaLabel: "Explore All 8 Centers",
  secondaryCtaHref: "/centers",
  portalLink: {
    label: "Call Academic & HR Helpline: 9654376543",
    href: "tel:+919654376543",
  },
  asideEyebrow: "RECRUITMENT & CAMPUS NETWORK",
  asideTitle: "8 Campuses + Remote Roles",
  asideSummary:
    "Opportunities in Delhi (Rajendra Nagar & Mukherjee Nagar), Jaipur, Bhopal, Indore, Patna, Ranchi, Prayagraj, Bengaluru, and KSG Online Learning.",
  asideMeta: [
    "Faculty & Subject Specialists",
    "PMP Academic Mentors",
    "AWSDP+ Evaluation Reviewers",
  ],
  highlightsHeading: {
    eyebrow: "CORE TEAMS",
    title: "Where Academic Talent Creates Impact at KSG",
    subtitle:
      "Every role at Khan Study Group directly supports aspirant clarity, answer-writing rigor, and disciplined mentorship.",
  },
  highlights: [
    {
      badge: "FACULTY",
      title: "UPSC GS, CSAT & Optional Specialists",
      description:
        "Lead classroom and KOL live lectures across Polity, Economy, History, Geography, Science-Tech, Ethics, CSAT, and Optional subjects.",
    },
    {
      badge: "MENTORSHIP",
      title: "PMP Academic Mentors & Interview Coaches",
      description:
        "Guide tight 1:10 to 1:25 aspirant cohorts with weekly study diagnostics, Mains copy clinics, and DAF-based Mock Interview preparation.",
    },
    {
      badge: "CONTENT & EVAL",
      title: "Test Series Authors & Copy Evaluators",
      description:
        "Research UPSC-grade Prelims MCQs, Current Connect briefs, and deliver structured 48-hour AWSDP+ Mains answer evaluations.",
    },
  ],
  modulesHeading: {
    eyebrow: "OPEN FUNCTIONS",
    title: "Current Hiring Tracks Across KSG India",
    subtitle:
      "Submit your academic CV, UPSC Mains/Interview credentials, or teaching portfolio through our /contact portal or helpline 9654376543.",
  },
  modules: [
    {
      title: "Senior & Associate UPSC Faculty",
      meta: "Full-Time / Visiting · Delhi NCR & Regional Centers",
      details:
        "Subject mastery in GS I–IV, CSAT, or Optional papers with proven classroom clarity, bilingual EN / हिन्दी fluency, and PYQ-anchored teaching.",
    },
    {
      title: "Academic Mentors (PMP & Mains)",
      meta: "Full-Time · On-Campus & Hybrid",
      details:
        "Candidates with UPSC CSE Mains/Interview experience to conduct daily student check-ins, target tracking, and one-on-one strategy sessions.",
    },
    {
      title: "Content Researchers & AWSDP+ Evaluators",
      meta: "Full-Time / Remote · Bilingual EN / हिन्दी",
      details:
        "Draft PT Shala questions, Current Connect analyses, and evaluate Mains answer copies with constructive structural feedback within 48 hours.",
    },
    {
      title: "Campus Academic Counselors & Operations",
      meta: "8 City Campuses · Student Onboarding",
      details:
        "Guide UPSC and MPPSC aspirants on batch selection, fee schedules, study material dispatch, and campus academic coordination.",
    },
  ],
  table: {
    eyebrow: "CAMPUS LOCATIONS",
    title: "Active Role Matrix Across KSG Campuses",
    subtitle:
      "Select your preferred city or KOL Online track when submitting an application via /contact.",
    headers: ["Role Track", "Preferred Background", "Locations", "Application Channel"],
    rows: [
      ["UPSC GS / Optional Faculty", "3+ yrs teaching or CSE Interview", "Delhi, Jaipur, Bhopal, Patna", "/contact or 9654376543"],
      ["PMP Academic Mentor", "UPSC CSE Mains / Interview appeared", "All 8 Centers & KOL Online", "/contact or 9654376543"],
      ["AWSDP+ Copy Evaluator", "Strong Mains writing & rubric rigor", "Delhi NCR & Remote Hybrid", "/contact or 9654376543"],
      ["Campus Counselor", "Ed-academic advising & bilingual skills", "Indore, Ranchi, Prayagraj, Bengaluru", "/contact or 9654376543"],
    ],
  },
  faqs: [
    {
      id: "career-apply",
      title: "How do I apply for faculty, mentor, or counselor roles at KSG India?",
      body: "Use the enquiry form at /contact (selecting your target campus and role in your message) or call our central desk at 9654376543 to share your resume, optional subject, and UPSC/teaching experience.",
      defaultOpen: true,
    },
    {
      id: "career-interview-appeared",
      title: "Do UPSC Mains or Interview-appeared candidates qualify for Mentorship roles?",
      body: "Yes. Candidates who have written UPSC CSE Mains or appeared in the Personality Test are strongly encouraged to apply as PMP Academic Mentors and AWSDP+ Answer Evaluators.",
    },
    {
      id: "career-remote",
      title: "Are remote or hybrid roles available for content and evaluation?",
      body: "Yes. Qualified AWSDP+ evaluators and bilingual content researchers can work in hybrid or remote schedules coordinated with our Delhi academic desk.",
    },
    {
      id: "career-selection",
      title: "What is the selection process for KSG faculty and mentors?",
      body: "Shortlisted candidates complete a subject/evaluation assessment followed by a demo lecture or mentoring simulation with Dr. A.R. Khan's academic review panel.",
    },
  ],
  ctaBanner: {
    eyebrow: "READY TO CONTRIBUTE?",
    title: "Connect With the KSG India Academic Hiring Desk",
    subtitle:
      "Submit your profile via /contact or speak directly with our coordination team on 9654376543.",
    primaryLabel: "Submit Profile via Contact",
    primaryHref: "/contact",
    secondaryLabel: "Call 9654376543",
    secondaryHref: "tel:+919654376543",
  },
};

export const PRAYAS_MPPSC_DATA: EditorialPageData = {
  slug: "prayas-ksg-mppsc",
  eyebrow: "MADHYA PRADESH CIVIL SERVICES",
  title: "Prayas KSG MPPSC",
  subtitle:
    "Focused MPPSC State Services Classroom and Hybrid program at KSG Bhopal and Indore campuses — combining KSG's national analytical pedagogy with Madhya Pradesh-specific GS, Essay, and CSAT preparation.",
  badge: "₹1,25,000 Offline · Bhopal & Indore",
  heroCtaLabel: "Enroll in Prayas MPPSC",
  heroCtaHref: "/admissions",
  secondaryCtaLabel: "Visit Bhopal Campus",
  secondaryCtaHref: "/centers/bhopal",
  imageSrc: "/images/courses/prayas_sq.jpg",
  imageAlt: "Prayas KSG MPPSC Classroom and Hybrid Course",
  imageFrame: "thumb",
  portalLink: {
    label: "Explore KSG Indore Campus",
    href: "/centers/indore",
  },
  asideEyebrow: "MPPSC FLAGSHIP TRACK",
  asideTitle: "₹1,25,000 Offline Fee",
  asideSummary:
    "Dedicated classroom batches at KSG Bhopal (MP Nagar) and KSG Indore (Bhawarkua Square) with bilingual EN / हिन्दी support.",
  asideMeta: [
    "Bhopal & Indore Campuses",
    "MPPSC Prelims + Mains + Interview",
    "Bilingual English & हिन्दी Batches",
  ],
  highlightsHeading: {
    eyebrow: "WHY PRAYAS KSG",
    title: "Built Exclusively for MPPSC Top-Rank Performance",
    subtitle:
      "Bridge state-specific syllabus depth with disciplined answer writing and regular mock testing.",
  },
  highlights: [
    {
      badge: "MP SPECIAL GS",
      title: "Deep Madhya Pradesh Syllabus Mastery",
      description:
        "Comprehensive coverage of MP history, tribes, culture, geography, economy, constitutional governance, and latest state budget initiatives.",
    },
    {
      badge: "OFFLINE & HYBRID",
      title: "Bhopal & Indore Classroom Centers",
      description:
        "Attend in-person classes at KSG Bhopal or KSG Indore with recorded KOL backup, printed MPPSC modules, and mentor office hours.",
    },
    {
      badge: "ANSWER WRITING",
      title: "3-Marker, 7-Marker & 10-Marker Precision",
      description:
        "Specialized practice tailored to MPPSC Mains word limits, Hindi Essay/Drafting papers, and Personality Test mock boards.",
    },
  ],
  modulesHeading: {
    eyebrow: "SYLLABUS ROADMAP",
    title: "Four-Stage Prayas KSG MPPSC Curriculum",
    subtitle:
      "Structured progression from MPPSC Prelims objective command to Mains paper-by-paper mastery.",
  },
  modules: [
    {
      title: "MPPSC Prelims GS & CSAT Foundation",
      meta: "Units 1–10 + State Current Affairs",
      details:
        "Unit-by-unit Prelims coverage including Information & Communication Technology, National/State Commissions, and Madhya Pradesh socio-economic milestones.",
    },
    {
      title: "MPPSC Mains Papers I, II & III",
      meta: "History, Geography, Polity, Economy & Sci-Tech",
      details:
        "Structured notes and daily answer writing covering MP-specific governance, welfare schemes, regional geography, and applied science.",
    },
    {
      title: "Paper IV Ethics, Paper V Hindi & Paper VI Essay",
      meta: "High-Scoring Differentiator Papers",
      details:
        "Focused workshops on thinkers, administrative case studies, general Hindi grammar/drafting, and structured state/national essays.",
    },
    {
      title: "MPPSC Test Series & Mock Interview Board",
      meta: "Evaluated Practice + DAF Mentoring",
      details:
        "Sectional and full-length MPPSC Prelims and Mains simulations followed by state-service interview panels in Bhopal and Indore.",
    },
  ],
  table: {
    eyebrow: "PROGRAM TRACKS",
    title: "Prayas KSG MPPSC Batch & Fee Overview",
    subtitle:
      "Consistent curriculum and faculty mentorship across both Madhya Pradesh centers.",
    headers: ["Track", "Campuses", "Medium", "Tuition Fee"],
    rows: [
      ["Prayas KSG MPPSC Foundation (Offline)", "Bhopal & Indore", "English & हिन्दी (Separate)", "₹1,25,000 Offline"],
      ["Prayas Hybrid + KOL Revision", "Bhopal / Indore + Online", "Bilingual EN / हिन्दी", "₹1,25,000 (Includes KOL Sync)"],
      ["MPPSC Mains Answer Writing & Test Series", "Bhopal, Indore & Online", "English & हिन्दी", "Contact Campus Desk"],
    ],
  },
  faqs: [
    {
      id: "prayas-centers",
      title: "Which KSG campuses offer the Prayas KSG MPPSC program?",
      body: "Prayas KSG MPPSC offline classroom batches run at our Bhopal (MP Nagar Zone-II) and Indore (Bhawarkua Square) campuses, supported by KSG Online Learning backups.",
      defaultOpen: true,
    },
    {
      id: "prayas-fee",
      title: "What is the fee for Prayas KSG MPPSC Offline Foundation?",
      body: "The Offline Foundation tuition fee is ₹1,25,000, covering Prelims, Mains Papers I–VI, printed MPPSC study material, and integrated test series practice.",
    },
    {
      id: "prayas-medium",
      title: "Is Prayas KSG MPPSC available in Hindi medium?",
      body: "Yes. Separate English and हिन्दी medium cohorts are conducted with dedicated bilingual study booklets and Paper V Hindi Essay/Drafting support.",
    },
    {
      id: "prayas-counseling",
      title: "How can I attend a demo session in Bhopal or Indore?",
      body: "Book a free campus counseling slot at /contact or call central helpline 9654376543 to visit the Bhopal or Indore academic desk.",
    },
  ],
  ctaBanner: {
    eyebrow: "MPPSC CLASSROOM ADMISSIONS",
    title: "Join Prayas KSG MPPSC in Bhopal or Indore",
    subtitle:
      "Speak with our Bhopal or Indore counselors via /admissions or call 9654376543 for upcoming batch dates.",
    primaryLabel: "Apply for Admission",
    primaryHref: "/admissions",
    secondaryLabel: "View Bhopal & Indore Centers",
    secondaryHref: "/centers",
  },
};

export const REVIEWS_DATA: EditorialPageData = {
  slug: "reviews",
  eyebrow: "VERIFIED STUDENT & TOPPER FEEDBACK",
  title: "Student Reviews & Topper Feedback",
  subtitle:
    "Authentic reflections from UPSC Civil Services rankers — including AIR 1, AIR 3, and AIR 5 — alongside GSFC, PMP, AWSDP+, and KOL Online foundation students across India.",
  badge: "AIR 1 · AIR 3 · AIR 5 Mentored",
  heroCtaLabel: "Explore Full Results Hall",
  heroCtaHref: "/results",
  secondaryCtaLabel: "Book a Demo & Counseling",
  secondaryCtaHref: "/contact",
  portalLink: {
    label: "Read About Dr. A.R. Khan's Pedagogy",
    href: "/about",
  },
  asideEyebrow: "ACADEMIC BENCHMARK",
  asideTitle: "3× All India Highest GS Marks",
  asideSummary:
    "Toppers consistently credit KSG's focused classroom scrutiny, Dr. A.R. Khan's guidance, and daily answer evaluation for top General Studies scores.",
  asideMeta: [
    "Tina Dabi — AIR 1 (CSE 2015-16)",
    "Rachit Raj — AIR 3 (CSE 2013-14)",
    "Srushti Jayant Deshmukh — AIR 5 (CSE 2018-19)",
  ],
  highlightsHeading: {
    eyebrow: "TOPPER VOICES",
    title: "Reflections From All India UPSC Rankers",
    subtitle:
      "How KSG classroom guidance, answer writing, and mock interviews translated into top Civil Services ranks.",
  },
  highlights: [
    {
      badge: "AIR 1 · CSE 2015-16",
      title: "Tina Dabi — Highest GS Score",
      description:
        "Credited KSG India's structured General Studies framework and answer-writing discipline under Dr. A.R. Khan for achieving All India highest GS marks.",
    },
    {
      badge: "AIR 3 · CSE 2013-14",
      title: "Rachit Raj — Highest GS Score",
      description:
        "Highlighted KSG's analytical clarity and regular Mains answer feedback as decisive factors in securing All India Rank 3.",
    },
    {
      badge: "AIR 5 · CSE 2018-19",
      title: "Srushti Jayant Deshmukh — Highest GS Score",
      description:
        "Trained at KSG Bhopal and Delhi for GS and Personality Test, emphasizing KSG's focused guidance on what to study and concise answer presentation.",
    },
  ],
  modulesHeading: {
    eyebrow: "COHORT TESTIMONIALS",
    title: "Feedback Across Foundation, Mentorship & Online Tracks",
    subtitle:
      "Student experiences across offline campuses, AWSDP+ evaluation cohorts, and KSG Online Learning (KOL).",
  },
  modules: [
    {
      title: "GSFC Classroom Foundation — Delhi Rajendra Nagar",
      meta: "Ananya Verma · Foundation & Mains Batch",
      details:
        "\"Dr. A.R. Khan's sessions taught me how to filter noise from current affairs and anchor every Mains answer in constitutional and institutional clarity.\"",
    },
    {
      title: "AWSDP+ Answer Evaluation — Hybrid Track",
      meta: "Rohan Kulkarni · Sociology Optional · CSE 2024 Mains",
      details:
        "\"Receiving evaluated copies within 48 hours kept me accountable every week. Mentor margin notes fixed my introductions and 15-marker conclusions.\"",
    },
    {
      title: "PMP Mentorship & PT Shala — Jaipur Campus",
      meta: "Meenakshi Sharma · Bilingual हिन्दी Cohort",
      details:
        "\"Having a 1:15 mentor group and daily Nitya Parikshan drills in हिन्दी removed guesswork during Prelims and gave me consistent revision checkpoints.\"",
    },
    {
      title: "KOL Live Online — Working Professional Track",
      meta: "Siddharth Nair · Bengaluru / KOL Online",
      details:
        "\"Live interactive lectures, crisp study material dispatch, and weekend mentor clinics let me complete the entire GS syllabus while working full-time.\"",
    },
  ],
  table: {
    eyebrow: "FEEDBACK LEDGER",
    title: "Verified Topper & Student Review Summary",
    subtitle:
      "Selected UPSC CSE rankers and active cohort learners mentored across KSG India programs.",
    headers: ["Name", "Rank / Cohort", "Optional / Focus", "Core KSG Strength Cited"],
    rows: [
      ["Tina Dabi", "AIR 1 (UPSC CSE 2015-16)", "PSIR / Highest GS", "Structured GS clarity & Dr. A.R. Khan's mentorship"],
      ["Rachit Raj", "AIR 3 (UPSC CSE 2013-14)", "Public Admin / Highest GS", "Analytical Mains presentation & test discipline"],
      ["Srushti Jayant Deshmukh", "AIR 5 (UPSC CSE 2018-19)", "Sociology / Highest GS", "Focused syllabus scrutiny & Bhopal-Delhi guidance"],
      ["Aditya Srivastava", "AIR 1 (UPSC CSE 2023)", "Electrical Engg / Interview", "Mock interview calibration & DAF depth"],
      ["Animesh Pradhan", "AIR 2 (UPSC CSE 2023)", "Sociology / Mock Panel", "Balanced policy perspective & personality feedback"],
    ],
  },
  faqs: [
    {
      id: "reviews-verify",
      title: "Are KSG topper selections and reviews mapped to official UPSC CSE cycles?",
      body: "Yes. Every ranker entry in our Results Hall and Reviews ledger lists the corresponding UPSC Civil Services Examination cycle, rank, and KSG mentorship track.",
      defaultOpen: true,
    },
    {
      id: "reviews-hindi",
      title: "What do Hindi-medium students say about KSG study materials and classes?",
      body: "Hindi-medium cohorts consistently highlight parallel हिन्दी classroom batches, translated Current Connect briefings, and bilingual AWSDP+ copy evaluation.",
    },
    {
      id: "reviews-demo",
      title: "Can prospective students speak with mentors or attend a demo before enrolling?",
      body: "Yes. Book a free counseling session via /contact or call 9654376543 to experience a sample class and discuss past student outcomes at your preferred center.",
    },
    {
      id: "reviews-results",
      title: "Where can I browse the full year-wise list of KSG toppers?",
      body: "Visit /results to filter KSG's verified UPSC CSE rankers by exam year, campus, and mentorship track.",
    },
  ],
  ctaBanner: {
    eyebrow: "EXPERIENCE KSG MENTORSHIP",
    title: "Inspect Full Topper Results or Schedule Your Counseling Session",
    subtitle:
      "Compare 2013–2024 UPSC CSE results or talk directly with an academic mentor about your attempt.",
    primaryLabel: "Browse Topper Results",
    primaryHref: "/results",
    secondaryLabel: "Book Free Counseling",
    secondaryHref: "/contact",
  },
};

export const CBOP_DATA: EditorialPageData = {
  slug: "cbop",
  eyebrow: "OPTIONAL ENRICHMENT · CURRENT LINKAGE",
  title: "CBOP — Current Based Optional Programme",
  subtitle:
    "Current Based Optional Programme (CBOP) delivers structured Optional Enrichment by linking contemporary developments, scholarly debates, and evaluated answer writing across PSIR, Sociology, Geography, and History.",
  badge: "PSIR · Sociology · Geography · History",
  heroCtaLabel: "Enroll in CBOP Enrichment",
  heroCtaHref: "/admissions",
  secondaryCtaLabel: "View All KSG Courses",
  secondaryCtaHref: "/courses",
  portalLink: {
    label: "Access CBOP Portal on ksglive.com",
    href: "https://ksglive.com/",
  },
  asideEyebrow: "OPTIONAL SCORE BOOSTER",
  asideTitle: "Static Theory + Current Linkage",
  asideSummary:
    "Turn your Optional Paper I and Paper II into a 300+ scoring advantage through weekly current briefs and evaluated answer tests.",
  asideMeta: [
    "PSIR, Sociology, Geography, History",
    "Weekly Current Optional Bulletins",
    "48-Hour Evaluated Optional Scripts",
  ],
  highlightsHeading: {
    eyebrow: "WHY CBOP MATTERS",
    title: "Bridging Static Optional Concepts With Contemporary UPSC Prompts",
    subtitle:
      "UPSC increasingly tests Optional subjects through dynamic real-world applications rather than textbook definitions alone.",
  },
  highlights: [
    {
      badge: "CURRENT LINKAGE",
      title: "Weekly Contemporary Case Compendiums",
      description:
        "Map Supreme Court rulings, geopolitical shifts, census/social indicators, and archaeological discoveries directly to Optional syllabus units.",
    },
    {
      badge: "ANSWER EVALUATION",
      title: "Thinker-Backed Structure & 48-Hr Review",
      description:
        "Practice integrating classical thinkers, scholars, and maps with current Indian examples under strict UPSC word limits.",
    },
    {
      badge: "PAPER I & II SYNC",
      title: "Unified Theory-to-India Application",
      description:
        "Connect theoretical Paper I frameworks seamlessly to Indian governance, society, regional geography, and historical debates in Paper II.",
    },
  ],
  modulesHeading: {
    eyebrow: "OPTIONAL SUBJECTS",
    title: "Subject Tracks Covered Under CBOP",
    subtitle:
      "Dedicated subject faculty curate weekly enrichment sessions and evaluated tests for four major UPSC Optionals.",
  },
  modules: [
    {
      title: "Political Science & International Relations (PSIR)",
      meta: "Paper I Theories + Paper II Foreign Policy",
      details:
        "Link political theory, constitutionalism, and comparative politics with Indo-Pacific diplomacy, global governance shifts, and contemporary Indian political debates.",
    },
    {
      title: "Sociology Optional Enrichment",
      meta: "Thinkers + Changing Indian Social Structures",
      details:
        "Connect Durkheim, Weber, Marx, and Indian sociologists to digital stratification, agrarian transformation, urbanization, and gender policy.",
    },
    {
      title: "Geography Optional Enrichment",
      meta: "Geomorphology / Models + Regional Planning",
      details:
        "Apply climatic models, urban systems, disaster resilience, and resource corridors using updated Indian case studies and schematic maps.",
    },
    {
      title: "History Optional Enrichment",
      meta: "Historiography + Contemporary Archaeological & Policy Links",
      details:
        "Sharpen historiographical debates, map locations, and thematic synthesis across Ancient, Medieval, Modern, and World History.",
    },
  ],
  table: {
    eyebrow: "CBOP STRUCTURE",
    title: "CBOP Optional Enrichment Matrix",
    subtitle:
      "Delivered in hybrid mode across KSG campuses and KSG Online Learning (KOL).",
    headers: ["Optional Subject", "Weekly Current Briefs", "Evaluated Tests", "Delivery Format"],
    rows: [
      ["PSIR (Political Science & IR)", "Weekly Geopolitics & Polity Digest", "8 Sectional + 4 Full Tests", "Offline & KOL Live"],
      ["Sociology", "Weekly Social Policy & Data Brief", "8 Sectional + 4 Full Tests", "Offline & KOL Live"],
      ["Geography", "Weekly Map & Environment Dossier", "8 Sectional + 4 Full Tests", "Offline & KOL Live"],
      ["History", "Historiography & Heritage Bulletin", "8 Sectional + 4 Full Tests", "Offline & KOL Live"],
    ],
  },
  faqs: [
    {
      id: "cbop-what",
      title: "What is CBOP (Current Based Optional Programme) at KSG India?",
      body: "CBOP is KSG's specialized Optional Enrichment programme designed to upgrade static Optional preparation with contemporary case studies, scholarly citations, and evaluated answer writing.",
      defaultOpen: true,
    },
    {
      id: "cbop-subjects",
      title: "Which Optional subjects are supported in CBOP?",
      body: "CBOP actively covers PSIR (Political Science & International Relations), Sociology, Geography, and History across both Paper I and Paper II.",
    },
    {
      id: "cbop-gs",
      title: "Do I need to be a GSFC student to enroll in CBOP?",
      body: "No. Both existing KSG Foundation students and independent aspirants who have completed static Optional reading can join CBOP standalone.",
    },
    {
      id: "cbop-portal",
      title: "How are CBOP answer scripts evaluated?",
      body: "Offline attendees submit scripts at their center, while KOL Online students upload scripts on ksglive.com for detailed faculty evaluation and mentor discussion.",
    },
  ],
  ctaBanner: {
    eyebrow: "UPGRADE YOUR OPTIONAL SCORE",
    title: "Integrate Current Based Optional Enrichment Into Your Mains Plan",
    subtitle:
      "Confirm upcoming CBOP batch dates for PSIR, Sociology, Geography, or History through Admissions or Helpline 9654376543.",
    primaryLabel: "Apply for CBOP",
    primaryHref: "/admissions",
    secondaryLabel: "Book Free Counseling",
    secondaryHref: "/contact",
  },
};

export const TERMS_DATA: EditorialPageData = {
  slug: "terms",
  eyebrow: "INSTITUTIONAL GOVERNANCE & TRANSPARENCY",
  title: "Terms, Enrollment & Privacy Policies",
  subtitle:
    "Clear, aspirant-first policies covering enrollment eligibility, campus/batch transfers, fee refund windows, academic integrity, and zero-database privacy protection across KSG India.",
  badge: "Zero-DB Privacy & Transparent Rules",
  heroCtaLabel: "Review Official Fee Structure",
  heroCtaHref: "/admissions/fee-structure",
  secondaryCtaLabel: "Contact Grievance Desk",
  secondaryCtaHref: "/contact",
  portalLink: {
    label: "Grievance & Admissions Helpline: 9654376543",
    href: "tel:+919654376543",
  },
  asideEyebrow: "GOVERNANCE SUMMARY",
  asideTitle: "Aspirant-First Clarity",
  asideSummary:
    "Published tuition schedules, documented refund and transfer timelines, and zero persistent web-enquiry database storage.",
  asideMeta: [
    "Official Fee Transparency",
    "7-Day Pre-Batch Refund Window",
    "Zero-DB Web Enquiry Handling",
  ],
  highlightsHeading: {
    eyebrow: "POLICY PILLARS",
    title: "Core Enrollment, Refund & Privacy Commitments",
    subtitle:
      "Every rule is structured so aspirants and families have complete visibility prior to fee payment.",
  },
  highlights: [
    {
      badge: "ENROLLMENT",
      title: "Clear Batch & Seat Confirmation",
      description:
        "Enrollment is confirmed upon receipt verification, photo ID check, and issuance of ksglive.com student credentials and study kit allocation.",
    },
    {
      badge: "REFUND WINDOWS",
      title: "Documented Fee Refund & Transfer Policy",
      description:
        "Written refund requests before batch commencement or within the initial orientation window follow transparent deduction rules for dispatched material.",
    },
    {
      badge: "PRIVACY",
      title: "Zero-DB Web Enquiry & Data Protection",
      description:
        "Online counseling enquiries are validated and routed solely for academic advising without selling or storing sensitive data in public web databases.",
    },
  ],
  modulesHeading: {
    eyebrow: "DETAILED TERMS",
    title: "Institutional Policy Sections",
    subtitle:
      "Review KSG India's standard terms across enrollment, fee governance, academic conduct, and student privacy.",
  },
  modules: [
    {
      title: "1. Enrollment Eligibility & Batch Transfer Rules",
      meta: "Offline, Hybrid & KOL Online Tracks",
      details:
        "Students enroll into a designated campus, medium (English or हिन्दी), and batch cycle. Inter-campus transfers (e.g., Bhopal to Delhi) or offline-to-KOL shifts are permitted subject to seat availability and written approval from the center academic desk.",
    },
    {
      title: "2. Fee Payment, Installments & Refund Windows",
      meta: "Transparent Razorpay & NEFT/IMPS Ledger",
      details:
        "Tuition fees follow the published schedule at /admissions/fee-structure. Refund requests submitted at least 7 days prior to batch start qualify for full tuition refund minus administrative/registration charges; post-commencement requests within the 10-day orientation window are pro-rated after deducting dispatched printed material costs.",
    },
    {
      title: "3. Academic Integrity & Portal Usage",
      meta: "ksglive.com & Classroom Code of Conduct",
      details:
        "KSG study booklets, PT Shala question banks, AWSDP+ model answers, and KOL video lectures are licensed strictly for individual enrolled aspirants. Credential sharing, unauthorized recording, or commercial redistribution results in immediate portal suspension.",
    },
    {
      title: "4. Privacy Policy, Zero-DB Handling & Grievance Redressal",
      meta: "Aspirant Data Protection & Helpline 9654376543",
      details:
        "We collect only the minimum contact and academic details required to schedule counseling, issue fee receipts, and provision ksglive.com access. KSG does not sell student data to third parties. For privacy inquiries, refund status, or grievance redressal, contact /contact or call 9654376543.",
    },
  ],
  table: {
    eyebrow: "POLICY SCHEDULE",
    title: "Enrollment, Transfer & Refund Governance Table",
    subtitle:
      "Standard timelines applicable across GSFC, AFC, KOL Online, Prayas MPPSC, and Test Series enrollments.",
    headers: ["Policy Area", "Applicable Window", "Documentation Required", "Resolution Contact"],
    rows: [
      ["Pre-Batch Cancellation & Refund", "Up to 7 days before batch start", "Original fee receipt + written request", "Admissions Desk / 9654376543"],
      ["Orientation Window Refund", "Within 10 days of batch orientation", "Receipt + unused material verification", "Center Coordinator / 9654376543"],
      ["Campus / Format Transfer", "Within first 45 days of cycle", "Transfer application + ID card", "Respective Campus Academic Head"],
      ["Privacy & Data Correction", "Anytime during or after enrollment", "Registered email / phone verification", "/contact or 9654376543"],
    ],
  },
  faqs: [
    {
      id: "terms-refund",
      title: "What is KSG India's fee refund policy after admission?",
      body: "Full tuition (minus nominal registration processing) is refundable up to 7 days before batch commencement. Requests within the 10-day orientation window are processed on a documented pro-rata basis after accounting for dispatched study material.",
      defaultOpen: true,
    },
    {
      id: "terms-transfer",
      title: "Can I transfer my enrollment from one KSG city center to another?",
      body: "Yes. Students relocating between cities (such as Bhopal, Indore, Jaipur, Patna, Ranchi, Prayagraj, Bengaluru, or Delhi) can request an inter-campus or KOL Online transfer through their campus academic desk.",
    },
    {
      id: "terms-privacy",
      title: "How does KSG India protect aspirant privacy on this website?",
      body: "This platform follows a zero-DB architecture for public enquiries—validating submissions via Zod schemas and routing them directly to academic counselors without storing sensitive records in third-party ad trackers.",
    },
    {
      id: "terms-grievance",
      title: "Who should I contact for fee receipt, refund, or academic grievances?",
      body: "Reach out via /contact or call the central helpline at 9654376543 (Monday to Saturday, 9:00 AM – 7:00 PM IST) with your enrollment reference.",
    },
  ],
  ctaBanner: {
    eyebrow: "NEED ENROLLMENT CLARIFICATION?",
    title: "Review Published Fees or Speak With Our Admissions Desk",
    subtitle:
      "Check complete program fees at /admissions/fee-structure or reach our helpline on 9654376543.",
    primaryLabel: "View Fee Structure",
    primaryHref: "/admissions/fee-structure",
    secondaryLabel: "Contact Admissions Desk",
    secondaryHref: "/contact",
  },
};
