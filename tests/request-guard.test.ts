import { describe, expect, it } from "vitest";
import { reportQuerySchema, workflowRequestSchema } from "@/lib/security/request-guard";

describe("request validation", () => {
  it("accepts known workflow identifier shapes", () => {
    const parsed = workflowRequestSchema.safeParse({
      candidateId: "cand-01",
      jobId: "job-ai-platform-staff"
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects malformed workflow payloads instead of falling back to another candidate", () => {
    const parsed = workflowRequestSchema.safeParse({
      candidateId: "../../../etc/passwd",
      jobId: ""
    });

    expect(parsed.success).toBe(false);
  });

  it("bounds report limits", () => {
    expect(reportQuerySchema.safeParse({ limit: "5" }).success).toBe(true);
    expect(reportQuerySchema.safeParse({ limit: "5000" }).success).toBe(false);
  });
});
