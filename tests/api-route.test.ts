import { describe, expect, it } from "vitest";
import { GET as getReports } from "@/app/api/reports/route";
import { POST as runWorkflow } from "@/app/api/workflow/run/route";

describe("api routes", () => {
  it("limits report responses", async () => {
    const request = new Request("http://localhost/api/reports?limit=3");
    const response = await getReports(request);
    const payload = (await response.json()) as { reports: unknown[] };

    expect(response.status).toBe(200);
    expect(payload.reports).toHaveLength(3);
  });

  it("rejects invalid workflow payloads", async () => {
    const request = new Request("http://localhost/api/workflow/run", {
      method: "POST",
      body: JSON.stringify({ candidateId: "bad", jobId: "" })
    });
    const response = await runWorkflow(request);

    expect(response.status).toBe(400);
  });

  it("returns 404 for well-formed but missing workflow entities", async () => {
    const request = new Request("http://localhost/api/workflow/run", {
      method: "POST",
      body: JSON.stringify({ candidateId: "cand-99", jobId: "job-ai-platform-staff" })
    });
    const response = await runWorkflow(request);

    expect(response.status).toBe(404);
  });
});
