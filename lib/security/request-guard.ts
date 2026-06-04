import { NextResponse } from "next/server";
import { z } from "zod";

export const workflowRequestSchema = z.object({
  candidateId: z.string().regex(/^cand-\d{2}$/),
  jobId: z.string().min(3).max(80)
});

export const reportQuerySchema = z.object({
  candidateId: z.string().regex(/^cand-\d{2}$/).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(25)
});

export function requireApiAccess(request: Request) {
  const requiredToken = process.env.API_ACCESS_TOKEN;

  if (!requiredToken || process.env.NODE_ENV !== "production") {
    return null;
  }

  const token = request.headers.get("x-api-token");
  if (token === requiredToken) {
    return null;
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function validationError(message = "Invalid request payload") {
  return NextResponse.json({ error: message }, { status: 400 });
}
