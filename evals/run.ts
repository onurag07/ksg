import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import {
  evaluateAnswer,
  FeedbackSchema,
  generateQuestions,
  InterviewConfigSchema,
  QuestionSetSchema,
} from "@/lib/interview";

const GoldenCaseSchema = z.object({
  id: z.string().min(1),
  description: z.string().min(1),
  config: InterviewConfigSchema,
  answerCase: z
    .object({
      question: z.string().min(5),
      answer: z.string().min(1),
      expectedScoreMin: z.number().int().min(1).max(5),
      expectedScoreMax: z.number().int().min(1).max(5),
      expectCitedFromAnswer: z.boolean(),
    })
    .refine((v) => v.expectedScoreMin <= v.expectedScoreMax, {
      message: "expectedScoreMin must be <= expectedScoreMax",
    }),
});

type GoldenCase = z.infer<typeof GoldenCaseSchema>;

async function loadGoldenCases(dir: string): Promise<GoldenCase[]> {
  const entries = (await readdir(dir)).filter((name) => name.endsWith(".json")).sort();
  if (entries.length === 0) {
    throw new Error(`No golden case JSON files found in ${dir}`);
  }
  const cases: GoldenCase[] = [];
  for (const file of entries) {
    const raw = await readFile(path.join(dir, file), "utf8");
    cases.push(GoldenCaseSchema.parse(JSON.parse(raw)));
  }
  return cases;
}

async function evaluateCase(golden: GoldenCase, live: boolean): Promise<string[]> {
  const errors: string[] = [];

  const qRaw = await generateQuestions(golden.config, { live });
  const qSet = QuestionSetSchema.safeParse(qRaw);
  if (!qSet.success) {
    errors.push(`QuestionSet schema failed: ${qSet.error.message}`);
  } else {
    const { questions } = qSet.data;
    if (questions.length !== golden.config.questionCount) {
      errors.push(`Expected ${golden.config.questionCount} questions, got ${questions.length}`);
    }
    if (new Set(questions.map((q) => q.prompt)).size !== questions.length) {
      errors.push("Duplicate question prompts detected");
    }
    if (new Set(questions.map((q) => q.id)).size !== questions.length) {
      errors.push("Duplicate question IDs detected");
    }
  }

  const fbRaw = await evaluateAnswer(golden.answerCase.question, golden.answerCase.answer, {
    live,
  });
  const fb = FeedbackSchema.safeParse(fbRaw);
  if (!fb.success) {
    errors.push(`Feedback schema failed: ${fb.error.message}`);
  } else {
    const { score, citedEvidence } = fb.data;
    if (score < golden.answerCase.expectedScoreMin || score > golden.answerCase.expectedScoreMax) {
      errors.push(
        `Score ${score} outside expected [${golden.answerCase.expectedScoreMin}..${golden.answerCase.expectedScoreMax}]`,
      );
    }
    if (golden.answerCase.expectCitedFromAnswer && !golden.answerCase.answer.includes(citedEvidence)) {
      errors.push(`citedEvidence "${citedEvidence}" not found in answer`);
    }
  }

  return errors;
}

async function main(): Promise<void> {
  const live = process.env.EVAL_LIVE === "1";
  const goldenDir = path.resolve(process.cwd(), "evals/golden");
  const cases = await loadGoldenCases(goldenDir);
  let failures = 0;

  console.log(`evals: running ${cases.length} golden cases (mode=${live ? "live" : "mock"})`);
  for (const golden of cases) {
    const errors = await evaluateCase(golden, live);
    if (errors.length === 0) {
      console.log(`PASS ${golden.id}`);
    } else {
      failures += 1;
      console.error(`FAIL ${golden.id}: ${errors.join("; ")}`);
    }
  }

  if (failures > 0) {
    console.error(`evals: ${failures}/${cases.length} failed`);
    process.exit(1);
  }
  console.log(`evals: ${cases.length}/${cases.length} passed`);
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`evals: fatal error: ${message}`);
  process.exit(1);
});
