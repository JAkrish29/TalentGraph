import { describe, expect, it } from "vitest";
import { candidates, jobs } from "@/lib/data/mock-data";
import { mockAIProvider } from "@/lib/providers/mock-ai-provider";

describe("mock AI provider", () => {
  it("produces structured resume and match output", async () => {
    const resume = await mockAIProvider.analyzeResume(candidates[0]);
    const match = await mockAIProvider.matchJob(candidates[0], jobs[0], resume);

    expect(resume.skills.length).toBeGreaterThan(0);
    expect(resume.achievements.length).toBeGreaterThan(0);
    expect(match.match).toBeGreaterThanOrEqual(0);
    expect(match.match).toBeLessThanOrEqual(100);
    expect(Array.isArray(match.missingSkills)).toBe(true);
  });
});
