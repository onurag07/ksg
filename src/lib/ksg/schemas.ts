import { z } from "zod";

export const StudyMediumSchema = z.enum(["en", "hi", "bilingual"]);
export const CourseFormatSchema = z.enum(["offline", "online", "hybrid"]);

export const CourseProgramSchema = z.object({
  slug: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  category: z.enum(["foundation", "mentorship", "online", "ncert", "optional"]),
  format: CourseFormatSchema,
  medium: StudyMediumSchema,
  durationMonths: z.number().int().positive(),
  feeInr: z.number().int().positive(),
  mentorshipRatio: z.string().min(1),
  nextBatchDate: z.string().min(1),
  imageSrc: z.string().min(1),
  summary: z.string().min(10),
  summaryHi: z.string().min(10),
  highlights: z.array(z.string().min(1)).min(3),
  syllabusModules: z.array(z.object({ id: z.string(), title: z.string(), body: z.string() })).min(3),
  centers: z.array(z.string().min(1)).min(1),
});

export const CenterLocationSchema = z.object({
  id: z.string().min(1),
  city: z.string().min(1),
  region: z.enum(["Delhi NCR", "North & Central", "East & South"]),
  branchName: z.string().min(1),
  address: z.string().min(5),
  phone: z.string().min(10),
  timings: z.string().min(1),
  programsOffered: z.array(z.string().min(1)).min(1),
  isFlagship: z.boolean().default(false),
});

export const TopperResultSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  rank: z.number().int().positive(),
  year: z.number().int().min(2015).max(2026),
  program: z.string().min(1),
  optionalSubject: z.string().min(1),
  attemptNote: z.string().min(1),
  quote: z.string().min(10),
});

export const TestSeriesItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  stage: z.enum(["Prelims PTS", "Mains MTS", "AWSDP+ Daily", "Optional"]),
  medium: StudyMediumSchema,
  totalTests: z.number().int().positive(),
  mode: z.string().min(1),
  startDate: z.string().min(1),
  feeInr: z.number().int().positive(),
  evaluationSla: z.string().min(1),
});

export const CurrentAffairsBriefSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  category: z.enum(["Polity & Governance", "Economy", "Environment & Sci-Tech", "International Relations"]),
  publishedDate: z.string().min(1),
  summary: z.string().min(10),
  summaryHi: z.string().min(10),
  gsPaper: z.string().min(1),
});

export const ExamResourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  stage: z.enum(["Prelims", "Mains", "Interview"]),
  format: z.string().min(1),
  summary: z.string().min(10),
});

const BaseEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name (min 2 characters).").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  targetYear: z.enum(["2026", "2027", "2028"]).default("2027"),
  courseSlug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/i, "Invalid course selection."),
  centerId: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/i, "Invalid center selection."),
  medium: z.enum(["en", "hi"]).default("en"),
  message: z.string().trim().max(500).optional().default(""),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export const CounselingRequestSchema = BaseEnquirySchema;
export const AdmissionEnquirySchema = BaseEnquirySchema;

export type CourseProgram = z.infer<typeof CourseProgramSchema>;
export type CenterLocation = z.infer<typeof CenterLocationSchema>;
export type TopperResult = z.infer<typeof TopperResultSchema>;
export type TestSeriesItem = z.infer<typeof TestSeriesItemSchema>;
export type CurrentAffairsBrief = z.infer<typeof CurrentAffairsBriefSchema>;
export type ExamResource = z.infer<typeof ExamResourceSchema>;
