import { z } from "zod";
import { buildFeedbackPrompt, buildQuestionPrompt } from "@/prompts/interview";

export const InterviewConfigSchema = z.object({
  role: z.string().min(1),
  level: z.enum(["junior", "mid", "senior", "staff"]),
  stack: z.array(z.string().min(1)).min(1),
  questionCount: z.number().int().min(1).max(10).default(3),
});

export const QuestionSchema = z.object({
  id: z.string().min(1),
  prompt: z.string().min(10),
  topic: z.string().min(1),
  rubricHints: z.array(z.string().min(1)).min(1),
});

export const QuestionSetSchema = z.object({
  questions: z.array(QuestionSchema).min(1),
});

export const FeedbackSchema = z.object({
  score: z.number().int().min(1).max(5),
  strengths: z.array(z.string().min(1)).min(1),
  improvements: z.array(z.string().min(1)).min(1),
  citedEvidence: z.string().min(1),
});

export type InterviewConfig = z.infer<typeof InterviewConfigSchema>;
export type QuestionSet = z.infer<typeof QuestionSetSchema>;
export type Feedback = z.infer<typeof FeedbackSchema>;

export async function generateQuestions(
  rawConfig: InterviewConfig,
  options: { live?: boolean } = {},
): Promise<QuestionSet> {
  const config = InterviewConfigSchema.parse(rawConfig);
  const promptText = buildQuestionPrompt({
    role: config.role,
    level: config.level,
    stack: config.stack,
    questionCount: config.questionCount,
  });
  void promptText;

  if (options.live) {
    throw new Error("TODO: live LLM client is not wired yet (set EVAL_LIVE=0 for mock mode).");
  }

  const questions = Array.from({ length: config.questionCount }, (_, index) => {
    const topic = config.stack[index % config.stack.length];
    return {
      id: `q-${index + 1}`,
      topic,
      prompt: `For a ${config.level} ${config.role}, explain a production trade-off in ${topic} (scenario ${index + 1}).`,
      rubricHints: [`Mentions concrete ${topic} trade-offs`, "Gives measurable impact"],
    };
  });

  return QuestionSetSchema.parse({ questions });
}

export async function evaluateAnswer(
  question: string,
  answer: string,
  options: { live?: boolean } = {},
): Promise<Feedback> {
  const promptText = buildFeedbackPrompt(question, answer);
  void promptText;

  if (options.live) {
    throw new Error("TODO: live LLM client is not wired yet (set EVAL_LIVE=0 for mock mode).");
  }

  const normalized = answer.trim();
  const snippet = normalized.slice(0, 60) || "no answer provided";
  const score = normalized.length >= 40 ? 4 : 2;

  return FeedbackSchema.parse({
    score,
    strengths: [
      normalized.length > 0
        ? `Addressed the prompt directly: "${snippet}"`
        : "Attempted response",
    ],
    improvements: ["Add concrete latency or error-rate metrics to support trade-offs."],
    citedEvidence: snippet,
  });
}
