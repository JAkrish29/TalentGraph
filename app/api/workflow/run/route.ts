import { NextResponse } from "next/server";
import { candidates, jobs } from "@/lib/data/mock-data";
import { requireApiAccess, validationError, workflowRequestSchema } from "@/lib/security/request-guard";
import { runHiringWorkflow } from "@/lib/workflow/hiring-workflow";

export async function POST(request: Request) {
  const unauthorized = requireApiAccess(request);
  if (unauthorized) return unauthorized;

  const rawBody = await request.json().catch(() => null);
  const parsed = workflowRequestSchema.safeParse(rawBody);
  if (!parsed.success) return validationError();

  const candidate = candidates.find((item) => item.id === parsed.data.candidateId);
  const job = jobs.find((item) => item.id === parsed.data.jobId);
  if (!candidate || !job) return NextResponse.json({ error: "Candidate or job not found" }, { status: 404 });

  try {
    const state = await runHiringWorkflow({ candidate, job });
    return NextResponse.json(state);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Workflow failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
