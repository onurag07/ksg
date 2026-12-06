import { z } from "zod";
import { CurrentAffairsBriefSchema, ExamResourceSchema } from "@/lib/ksg/schemas";

export const HubStageSchema = ExamResourceSchema.shape.stage;
export const HubCategorySchema = CurrentAffairsBriefSchema.shape.category;

export const SeedUpscHubItemSchema = z.object({
  id: z.string().min(1),
  stage: HubStageSchema,
  year: z.number().int().min(2020).max(2027),
  category: HubCategorySchema,
  title: z.string().min(1),
  titleHi: z.string().min(1),
  summary: z.string().min(10),
  summaryHi: z.string().min(10),
  format: z.string().min(1),
  publishedDate: z.string().min(1),
  gsPaper: z.string().min(1),
  topicSlug: z.string().min(1),
});

export type SeedUpscHubItem = z.infer<typeof SeedUpscHubItemSchema>;

const RAW_SEED_UPSC_HUB: SeedUpscHubItem[] = [
  {
    id: "hub-ca-fiscal-federalism",
    stage: "Mains",
    year: 2026,
    category: "Economy",
    title: "16th Finance Commission Terms & State Devolution Mechanics",
    titleHi: "16वें वित्त आयोग की शर्तें और राज्यों को कर हस्तांतरण",
    summary:
      "Current Connect analysis of horizontal equity weights, green transition incentives, and fiscal deficit trajectories for GS Paper III.",
    summaryHi:
      "जीएस पेपर III के लिए क्षैतिज समानता मानदंड, हरित संक्रमण प्रोत्साहन और राजकोषीय घाटे के लक्ष्यों का करेंट कनेक्ट विश्लेषण।",
    format: "Current Connect (CIWP)",
    publishedDate: "2026-12-05",
    gsPaper: "GS III",
    topicSlug: "16th-finance-commission-devolution",
  },
  {
    id: "hub-ca-digital-public-infra",
    stage: "Mains",
    year: 2026,
    category: "Polity & Governance",
    title: "Governance Standards for Sovereign Digital Public Infrastructure",
    titleHi: "डिजिटल सार्वजनिक अवसंरचना (DPI) के लिए शासन मानक",
    summary:
      "HIeFeeds synthesis on interoperability, consent architecture, and grievance redressal frameworks mapped to GS Paper II.",
    summaryHi:
      "जीएस पेपर II के लिए अंतर-संचालनीयता, डेटा सहमति ढांचे और शिकायत निवारण प्रणाली का HIeFeeds संकलन।",
    format: "HIeFeeds Editorial Digest",
    publishedDate: "2026-12-04",
    gsPaper: "GS II",
    topicSlug: "sovereign-digital-public-infrastructure",
  },
  {
    id: "hub-ca-green-hydrogen",
    stage: "Prelims",
    year: 2026,
    category: "Environment & Sci-Tech",
    title: "National Green Hydrogen Mission Electrolyser Targets & Prelims Matrix",
    titleHi: "राष्ट्रीय हरित हाइड्रोजन मिशन और प्रारंभिक परीक्षा प्रश्न मैट्रिक्स",
    summary:
      "Industrial decarbonization pathways for steel and fertilizer sectors paired with Prelims statement-elimination traps.",
    summaryHi:
      "इस्पात एवं उर्वरक क्षेत्रों में डीकार्बोनाइजेशन और प्रारंभिक परीक्षा के कथन-आधारित प्रश्नों के प्रमुख बिंदु।",
    format: "Current Connect · Prelims Booster",
    publishedDate: "2026-12-03",
    gsPaper: "GS III & Prelims",
    topicSlug: "national-green-hydrogen-mission",
  },
  {
    id: "hub-ca-indo-pacific-maritime",
    stage: "Mains",
    year: 2026,
    category: "International Relations",
    title: "Indo-Pacific Maritime Domain Awareness & Blue Economy Treaties",
    titleHi: "हिंद-प्रशांत समुद्री जागरूकता और नीली अर्थव्यवस्था समझौते",
    summary:
      "Strategic chokepoints, BBNJ high-seas treaty implications, and India's SAGAR maritime diplomacy for GS Paper II.",
    summaryHi:
      "रणनीतिक समुद्री मार्ग, BBNJ संधि और भारत की सागर कूटनीति का जीएस पेपर II हेतु विश्लेषण।",
    format: "Current Connect (CIWP)",
    publishedDate: "2026-12-02",
    gsPaper: "GS II",
    topicSlug: "indo-pacific-blue-economy",
  },
  {
    id: "hub-prelims-pyq-matrix",
    stage: "Prelims",
    year: 2025,
    category: "Polity & Governance",
    title: "UPSC Prelims 10-Year Subject-Wise PYQ Matrix",
    titleHi: "यूपीएससी प्रारंभिक परीक्षा 10-वर्षीय विषयवार प्रश्न बैंक",
    summary:
      "Topic-tagged previous year questions across Polity, Economy, Environment, and Modern History with option-elimination notes.",
    summaryHi:
      "राजव्यवस्था, अर्थव्यवस्था, पर्यावरण और आधुनिक इतिहास के विगत 10 वर्षों के प्रश्नों का विषयवार संकलन।",
    format: "Bilingual PDF + Interactive Index",
    publishedDate: "2025-11-20",
    gsPaper: "Prelims GS I & CSAT",
    topicSlug: "upsc-prelims-10-year-pyq-matrix",
  },
  {
    id: "hub-mains-micro-syllabus",
    stage: "Mains",
    year: 2025,
    category: "Economy",
    title: "Micro-Decoded UPSC Mains Syllabus (GS I–IV & Essay)",
    titleHi: "यूपीएससी मुख्य परीक्षा सूक्ष्म पाठ्यक्रम (GS I–IV एवं निबंध)",
    summary:
      "Line-by-line breakdown of UPSC Mains keywords paired with standard reference books and HIeFeeds value-add examples.",
    summaryHi:
      "यूपीएससी मुख्य परीक्षा के प्रत्येक विषय का सूक्ष्म विभाजन, मानक पुस्तकें और उत्तर-लेखन उदाहरण।",
    format: "Editorial Reference Guide",
    publishedDate: "2025-10-15",
    gsPaper: "GS I–IV & Essay",
    topicSlug: "micro-decoded-upsc-mains-syllabus",
  },
  {
    id: "hub-interview-daf-diagnostic",
    stage: "Interview",
    year: 2026,
    category: "Polity & Governance",
    title: "Personality Test & DAF Diagnostic Checklist",
    titleHi: "व्यक्तित्व परीक्षण और DAF तैयारी मार्गदर्शिका",
    summary:
      "Structured interview board checklist covering home state issues, academic background, service preference, and ethical dilemmas.",
    summaryHi:
      "गृह राज्य, शैक्षणिक पृष्ठभूमि, सेवा वरीयता और प्रशासनिक नैतिक दुविधाओं पर आधारित साक्षात्कार तैयारी मार्गदर्शिका।",
    format: "Board Simulation Framework",
    publishedDate: "2026-01-12",
    gsPaper: "Personality Test",
    topicSlug: "personality-test-daf-diagnostic",
  },
  {
    id: "hub-interview-ir-briefs",
    stage: "Interview",
    year: 2025,
    category: "International Relations",
    title: "HIeFeeds Diplomatic Dossier for UPSC Board Interviews",
    titleHi: "यूपीएससी साक्षात्कार हेतु HIeFeeds कूटनीतिक डोजियर",
    summary:
      "Balanced policy positions on neighbourhood first, multilateral reforms, and critical-mineral supply chains for board cross-questioning.",
    summaryHi:
      "पड़ोसी प्रथम नीति, बहुपक्षीय सुधार और महत्वपूर्ण खनिज आपूर्ति श्रृंखलाओं पर साक्षात्कार हेतु संतुलित नीति विश्लेषण।",
    format: "HIeFeeds Interview Brief",
    publishedDate: "2025-12-18",
    gsPaper: "Personality Test",
    topicSlug: "hiefeeds-diplomatic-interview-dossier",
  },
];

export const SEED_UPSC_HUB: SeedUpscHubItem[] = z
  .array(SeedUpscHubItemSchema)
  .parse(RAW_SEED_UPSC_HUB);

export interface HubFilterOptions {
  stage?: SeedUpscHubItem["stage"];
  year?: number;
  category?: SeedUpscHubItem["category"];
}

export function filterHubResources(filters: HubFilterOptions = {}): SeedUpscHubItem[] {
  return SEED_UPSC_HUB.filter((item) => {
    const stageMatch = !filters.stage || item.stage === filters.stage;
    const yearMatch = filters.year === undefined || item.year === filters.year;
    const categoryMatch = !filters.category || item.category === filters.category;
    return stageMatch && yearMatch && categoryMatch;
  });
}

export const BookListItemSchema = z.object({
  id: z.string().min(1),
  subject: z.string().min(1),
  stage: HubStageSchema,
  bookTitle: z.string().min(1),
  authorOrPublisher: z.string().min(1),
  priority: z.enum(["Core NCERT", "Standard Reference", "Current & Value-Add"]),
});

export type BookListItem = z.infer<typeof BookListItemSchema>;

export const BOOK_LIST: BookListItem[] = z.array(BookListItemSchema).parse([
  {
    id: "book-polity-laxmikanth",
    subject: "Indian Polity & Constitution",
    stage: "Prelims",
    bookTitle: "Indian Polity + Class XI NCERT (Indian Constitution at Work)",
    authorOrPublisher: "M. Laxmikanth & NCERT",
    priority: "Standard Reference",
  },
  {
    id: "book-history-spectrum",
    subject: "Modern Indian History",
    stage: "Prelims",
    bookTitle: "A Brief History of Modern India + Themes in Indian History III",
    authorOrPublisher: "Spectrum & NCERT Class XII",
    priority: "Standard Reference",
  },
  {
    id: "book-geo-ncert",
    subject: "Geography",
    stage: "Prelims",
    bookTitle: "Fundamentals of Physical Geography & India: Physical Environment",
    authorOrPublisher: "NCERT Class XI + GC Leong",
    priority: "Core NCERT",
  },
  {
    id: "book-econ-survey",
    subject: "Indian Economy",
    stage: "Mains",
    bookTitle: "Macroeconomics Class XII + Union Budget & Economic Survey Digest",
    authorOrPublisher: "NCERT & KSG Current Connect",
    priority: "Current & Value-Add",
  },
  {
    id: "book-ethics-arc",
    subject: "Ethics, Integrity & Aptitude (GS IV)",
    stage: "Mains",
    bookTitle: "2nd ARC 4th Report (Ethics in Governance) + KSG Case-Study Workbook",
    authorOrPublisher: "ARC & KSG Academic Cell",
    priority: "Standard Reference",
  },
  {
    id: "book-daf-india-yearbook",
    subject: "Personality Test & DAF",
    stage: "Interview",
    bookTitle: "India Year Book Selected Ministries + State Socio-Economic Review",
    authorOrPublisher: "Publications Division & KSG Board Panel",
    priority: "Current & Value-Add",
  },
]);

export const SyllabusModuleSchema = z.object({
  id: z.string().min(1),
  paper: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  topics: z.array(z.string().min(1)).min(2),
});

export type SyllabusModule = z.infer<typeof SyllabusModuleSchema>;

export const SYLLABUS_MODULES: SyllabusModule[] = z.array(SyllabusModuleSchema).parse([
  {
    id: "syl-prelims",
    paper: "Prelims GS I & CSAT",
    title: "Prelims Screening & Quantitative Aptitude",
    titleHi: "प्रारंभिक परीक्षा सामान्य अध्ययन एवं सीसैट",
    topics: [
      "Current events of national and international importance",
      "History of India, Indian Polity, Economic & Social Development",
      "Comprehension, logical reasoning, and Class X numeracy (CSAT)",
    ],
  },
  {
    id: "syl-gs1",
    paper: "Mains GS Paper I",
    title: "Indian Heritage, Culture, History & Geography",
    titleHi: "भारतीय विरासत, संस्कृति, इतिहास एवं भूगोल",
    topics: [
      "Indian culture from ancient to modern times & freedom struggle",
      "Salient features of Indian Society, women empowerment, and secularism",
      "Physical geography, resource distribution, and geophysical phenomena",
    ],
  },
  {
    id: "syl-gs2",
    paper: "Mains GS Paper II",
    title: "Governance, Constitution, Polity, Social Justice & IR",
    titleHi: "शासन, संविधान, राजव्यवस्था, सामाजिक न्याय एवं अंतर्राष्ट्रीय संबंध",
    topics: [
      "Indian Constitution, federalism, Parliament, and judiciary",
      "Statutory bodies, e-governance, transparency, and welfare schemes",
      "India and its neighbourhood, bilateral groupings, and global institutions",
    ],
  },
  {
    id: "syl-gs3",
    paper: "Mains GS Paper III",
    title: "Technology, Economic Development, Biodiversity & Security",
    titleHi: "प्रौद्योगिकी, आर्थिक विकास, जैव विविधता एवं आंतरिक सुरक्षा",
    topics: [
      "Inclusive growth, government budgeting, agriculture, and infrastructure",
      "Science & technology indigenisation, space, AI, and biotechnology",
      "Disaster management, environmental conservation, and internal security",
    ],
  },
  {
    id: "syl-gs4",
    paper: "Mains GS Paper IV & Essay",
    title: "Ethics, Integrity, Aptitude & Philosophical Essay",
    titleHi: "नीतिशास्त्र, सत्यनिष्ठा, अभिरुचि एवं निबंध",
    topics: [
      "Ethics and human interface, attitude, and foundational civil service values",
      "Emotional intelligence, probity in governance, and RTI/citizen charters",
      "Applied administrative case studies and two-section philosophical essays",
    ],
  },
]);
