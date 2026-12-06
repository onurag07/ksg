import { describe, expect, it } from "vitest";
import { evaluateAnswer, generateQuestions } from "./interview";

describe("interview domain stubs", () => {
  it("generates requested number of unique questions", async () => {
    const res = await generateQuestions({
      role: "Frontend Engineer",
      level: "senior",
      stack: ["Next.js", "TypeScript"],
      questionCount: 3,
    });
    expect(res.questions).toHaveLength(3);
    const prompts = new Set(res.questions.map((q) => q.prompt));
    expect(prompts.size).toBe(3);
  });

  it("evaluates answers and cites answer text", async () => {
    const answer = "I profile RSC waterfalls using Server Timing headers and cache expensive DB queries.";
    const fb = await evaluateAnswer("How do you debug slow SSR?", answer);
    expect(fb.score).toBeGreaterThanOrEqual(1);
    expect(fb.score).toBeLessThanOrEqual(5);
    expect(answer).toContain(fb.citedEvidence);
  });
});
