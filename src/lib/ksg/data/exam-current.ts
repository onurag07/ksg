import { z } from "zod";
import {
  CurrentAffairsBriefSchema,
  ExamResourceSchema,
  TestSeriesItemSchema,
  type CurrentAffairsBrief,
  type ExamResource,
  type TestSeriesItem,
} from "@/lib/ksg/schemas";

const RAW_TEST_SERIES: TestSeriesItem[] = [
  {
    id: "pts-2027",
    title: "KSG Prelims Test Series (PTS — 32 Tests)",
    stage: "Prelims PTS",
    medium: "bilingual",
    totalTests: 32,
    mode: "Offline + KOL Online",
    startDate: "18 Jan 2027",
    feeInr: 12500,
    evaluationSla: "Instant All-India Ranking & Detailed Explanations",
  },
  {
    id: "mts-2027",
    title: "Integrated Mains Test Series (MTS — 20 Tests)",
    stage: "Mains MTS",
    medium: "bilingual",
    totalTests: 20,
    mode: "Offline + Digital Upload",
    startDate: "25 Jan 2027",
    feeInr: 18000,
    evaluationSla: "48-Hour Faculty Evaluation + 1-on-1 Review",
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
    evaluationSla: "Daily Mentor Rubric & Model Synopsis (EN/HI)",
  },
  {
    id: "opt-psir",
    title: "PSIR & Geography Optional Test Series",
    stage: "Optional",
    medium: "en",
    totalTests: 12,
    mode: "Offline + KOL Online",
    startDate: "05 Feb 2027",
    feeInr: 16000,
    evaluationSla: "72-Hour Subject Specialist Audit",
  },
];

const RAW_CURRENT_AFFAIRS: CurrentAffairsBrief[] = [
  {
    id: "ca-fiscal-federalism",
    title: "16th Finance Commission Terms & State Devolution Mechanics",
    titleHi: "16वें वित्त आयोग की शर्तें और राज्यों को कर हस्तांतरण",
    category: "Economy",
    publishedDate: "2026-12-05",
    summary: "Analysis of horizontal equity weights, green transition incentives, and fiscal deficit trajectories for GS Paper III.",
    summaryHi: "जीएस पेपर III के लिए क्षैतिज समानता मानदंड और राजकोषीय घाटे के लक्ष्यों का विश्लेषण।",
    gsPaper: "GS III",
  },
  {
    id: "ca-digital-public-infra",
    title: "Governance Standards for Sovereign Digital Public Infrastructure",
    titleHi: "डिजिटल सार्वजनिक अवसंरचना (DPI) के लिए शासन मानक",
    category: "Polity & Governance",
    publishedDate: "2026-12-04",
    summary: "Interoperability, consent architecture, and grievance redressal frameworks mapped to GS Paper II.",
    summaryHi: "जीएस पेपर II के लिए अंतर-संचालनीयता और डेटा सहमति ढांचे की समीक्षा।",
    gsPaper: "GS II",
  },
  {
    id: "ca-green-hydrogen",
    title: "National Green Hydrogen Mission Electrolyser Targets",
    titleHi: "राष्ट्रीय हरित हाइड्रोजन मिशन और इलेक्ट्रोलाइज़र लक्ष्य",
    category: "Environment & Sci-Tech",
    publishedDate: "2026-12-03",
    summary: "Industrial decarbonization pathways for steel and fertilizer sectors with Prelims statement traps.",
    summaryHi: "इस्पात एवं उर्वरक क्षेत्रों में डीकार्बोनाइजेशन और प्रारंभिक परीक्षा के प्रमुख बिंदु।",
    gsPaper: "GS III",
  },
  {
    id: "ca-indo-pacific-maritime",
    title: "Indo-Pacific Maritime Domain Awareness & Blue Economy Treaties",
    titleHi: "हिंद-प्रशांत समुद्री जागरूकता और नीली अर्थव्यवस्था समझौते",
    category: "International Relations",
    publishedDate: "2026-12-02",
    summary: "Strategic chokepoints, BBNJ treaty implications, and India's SAGAR diplomacy.",
    summaryHi: "रणनीतिक समुद्री मार्ग और भारत की सागर कूटनीति का जीएस II विश्लेषण।",
    gsPaper: "GS II",
  },
];

const RAW_EXAM_RESOURCES: ExamResource[] = [
  {
    id: "res-prelims-pyq",
    title: "UPSC Prelims 10-Year Subject-Wise PYQ Matrix",
    titleHi: "यूपीएससी प्रारंभिक परीक्षा 10-वर्षीय विषयवार प्रश्न बैंक",
    stage: "Prelims",
    format: "Bilingual PDF + Interactive Index",
    summary: "Topic-tagged previous year questions across Polity, Economy, Environment, and Modern History.",
  },
  {
    id: "res-mains-syllabus",
    title: "Micro-Decoded UPSC Mains Syllabus (GS I–IV & Essay)",
    titleHi: "यूपीएससी मुख्य परीक्षा सूक्ष्म पाठ्यक्रम (GS I–IV एवं निबंध)",
    stage: "Mains",
    format: "Editorial Reference Guide",
    summary: "Line-by-line breakdown of UPSC Mains keywords paired with standard reference books.",
  },
  {
    id: "res-ciwp",
    title: "Current Connect (CIWP) Monthly Compendium",
    titleHi: "करेंट कनेक्ट (CIWP) मासिक संकलन",
    stage: "Mains",
    format: "English & Hindi Digest",
    summary: "Curated PIB, PRS, and editorial syntheses ready for Mains value addition.",
  },
  {
    id: "res-daf-prep",
    title: "Personality Test & DAF Diagnostic Checklist",
    titleHi: "व्यक्तित्व परीक्षण और DAF तैयारी मार्गदर्शिका",
    stage: "Interview",
    format: "Board Simulation Framework",
    summary: "Structured checklist covering home state, academic background, service preference, and ethical dilemmas.",
  },
];

export const TEST_SERIES_CATALOG: TestSeriesItem[] = z.array(TestSeriesItemSchema).parse(RAW_TEST_SERIES);
export const CURRENT_AFFAIRS_CATALOG: CurrentAffairsBrief[] = z.array(CurrentAffairsBriefSchema).parse(RAW_CURRENT_AFFAIRS);
export const EXAM_RESOURCES_CATALOG: ExamResource[] = z.array(ExamResourceSchema).parse(RAW_EXAM_RESOURCES);
