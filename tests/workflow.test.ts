import { describe, expect, it } from "vitest";
import { candidates, jobs } from "@/lib/data/mock-data";
import { runHiringWorkflow } from "@/lib/workflow/hiring-workflow";

describe("hiring workflow", () => {
  it("runs every agent and returns a recommendation", async () => {
    const state = await runHiringWorkflow({ candidate: candidates[0], job: jobs[0] });

    expect(state.errors).toHaveLength(0);
    expect(state.resumeAnalysis?.confidence).toBeGreaterThan(0);
    expect(state.jdMatch?.match).toBeGreaterThan(0);
    expect(state.interviewPlan?.technical.length).toBeGreaterThan(0);
    expect(state.transcript?.turns.length).toBeGreaterThan(0);
    expect(state.interviewAnalysis?.technicalDepth).toBeGreaterThan(0);
    expect(state.recommendation?.recommendation).toMatch(/Strong Hire|Hire|Maybe|Reject/);
    expect(state.trace.filter((event) => event.status === "succeeded")).toHaveLength(6);
    expect(state.trace.every((event) => typeof event.attempt === "number")).toBe(true);
  });
});
