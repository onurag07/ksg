import { z } from "zod";
import { TopperResultSchema, type TopperResult } from "@/lib/ksg/schemas";

const RAW_SEED_TOPPERS: TopperResult[] = [
  {
    id: "ishita-kishore",
    name: "Ishita Kishore",
    rank: 1,
    year: 2022,
    program: "KSG Mock Interview & Mentorship",
    optionalSubject: "Political Science & IR",
    attemptNote: "AIR 1 · UPSC CSE 2022",
    quote:
      "Structured mock panel feedback at KSG helped sharpen policy balance and composure under cross-questioning.",
  },
  {
    id: "garima-lohia",
    name: "Garima Lohia",
    rank: 2,
    year: 2022,
    program: "AWSDP+ & Personality Test",
    optionalSubject: "Commerce & Accountancy",
    attemptNote: "AIR 2 · UPSC CSE 2022",
    quote:
      "Daily timed answer writing turned abstract notes into crisp 7-minute Mains responses.",
  },
  {
    id: "uma-harathi-n",
    name: "Uma Harathi N",
    rank: 3,
    year: 2022,
    program: "KSG Mock Interview & Mentorship",
    optionalSubject: "Anthropology",
    attemptNote: "AIR 3 · UPSC CSE 2022",
    quote:
      "KSG's panel simulated diverse board perspectives and refined how I defended grassroots governance examples.",
  },
  {
    id: "aditya-srivastava",
    name: "Aditya Srivastava",
    rank: 1,
    year: 2023,
    program: "KSG Interview Guidance",
    optionalSubject: "Electrical Engineering",
    attemptNote: "AIR 1 · UPSC CSE 2023",
    quote:
      "Targeted DAF interrogation and balanced administrative framing from Dr. Khan's board boosted my interview confidence.",
  },
  {
    id: "animesh-pradhan",
    name: "Animesh Pradhan",
    rank: 2,
    year: 2023,
    program: "PMP & Interview Guidance",
    optionalSubject: "Sociology",
    attemptNote: "AIR 2 · UPSC CSE 2023",
    quote:
      "Mentor feedback on Mains value addition and crisp ethical reasoning kept every answer focused on examiner expectations.",
  },
  {
    id: "donuru-ananya-reddy",
    name: "Donuru Ananya Reddy",
    rank: 3,
    year: 2023,
    program: "KSG Interview Guidance",
    optionalSubject: "Anthropology",
    attemptNote: "AIR 3 · UPSC CSE 2023",
    quote:
      "KSG's mock board reviews highlighted subtle phrasing gaps and strengthened my clarity on federal policy issues.",
  },
  {
    id: "shruti-sharma",
    name: "Shruti Sharma",
    rank: 1,
    year: 2021,
    program: "KSG Interview Guidance",
    optionalSubject: "History",
    attemptNote: "AIR 1 · UPSC CSE 2021",
    quote:
      "Focused DAF interrogation with Dr. Khan's panel surfaced blind spots weeks before the UPSC board.",
  },
  {
    id: "ankita-agarwal",
    name: "Ankita Agarwal",
    rank: 2,
    year: 2021,
    program: "GS Foundation & Mock Interview",
    optionalSubject: "Political Science & IR",
    attemptNote: "AIR 2 · UPSC CSE 2021",
    quote:
      "Consistent Prelims-to-Mains integration and constructive mentor debriefs anchored my preparation timeline.",
  },
  {
    id: "shubham-kumar",
    name: "Shubham Kumar",
    rank: 1,
    year: 2020,
    program: "KSG Mock Interview & Mentorship",
    optionalSubject: "Anthropology",
    attemptNote: "AIR 1 · UPSC CSE 2020",
    quote:
      "Analytical mock interviews at KSG trained me to articulate grounded administrative solutions under pressure.",
  },
  {
    id: "srushti-deshmukh",
    name: "Srushti Jayant Deshmukh",
    rank: 5,
    year: 2018,
    program: "GS Foundation & Mock Interview",
    optionalSubject: "Sociology",
    attemptNote: "AIR 5 · First Attempt",
    quote:
      "Consistent answer evaluation and mentor accountability kept my first-attempt schedule disciplined.",
  },
  {
    id: "tina-dabi",
    name: "Tina Dabi",
    rank: 1,
    year: 2015,
    program: "KSG Personality Test Program",
    optionalSubject: "Political Science & IR",
    attemptNote: "AIR 1 · First Attempt",
    quote:
      "KSG's analytical current-affairs framing elevated both my GS Mains structure and interview depth.",
  },
  {
    id: "athar-aamir",
    name: "Athar Aamir Khan",
    rank: 2,
    year: 2015,
    program: "GS Test Series & Mentorship",
    optionalSubject: "Philosophy",
    attemptNote: "AIR 2 · UPSC CSE 2015",
    quote:
      "Dr. Khan's emphasis on clarity over jargon transformed how I approached Ethics and GS II.",
  },
];

export const SEED_TOPPERS: TopperResult[] = z.array(TopperResultSchema).parse(RAW_SEED_TOPPERS);

export interface TopperFilterOptions {
  year?: number;
  program?: string;
  optionalSubject?: string;
}

export function filterToppers(filters: TopperFilterOptions = {}): TopperResult[] {
  const normalizedProgram = filters.program?.trim().toLowerCase();
  const normalizedOptional = filters.optionalSubject?.trim().toLowerCase();

  return SEED_TOPPERS.filter((topper) => {
    const yearMatch = filters.year === undefined || topper.year === filters.year;
    const programMatch =
      !normalizedProgram || topper.program.toLowerCase() === normalizedProgram;
    const optionalMatch =
      !normalizedOptional || topper.optionalSubject.toLowerCase() === normalizedOptional;

    return yearMatch && programMatch && optionalMatch;
  });
}
