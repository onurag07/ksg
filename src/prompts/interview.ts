export interface PromptInput {
  role: string;
  level: string;
  stack: string[];
  questionCount: number;
}

export function buildQuestionPrompt(input: PromptInput): string {
  return [
    `Generate ${input.questionCount} distinct technical interview questions.`,
    `Target role: ${input.role} (${input.level}).`,
    `Tech stack: ${input.stack.join(", ")}.`,
    "Return JSON matching { questions: Array<{ id, prompt, topic, rubricHints }> }.",
  ].join("\n");
}

export function buildFeedbackPrompt(question: string, answer: string): string {
  return [
    "Evaluate the candidate answer objectively and cite specific phrases from the answer.",
    `Question: ${question}`,
    `Answer: ${answer}`,
    "Return JSON matching { score, strengths, improvements, citedEvidence }.",
  ].join("\n");
}
