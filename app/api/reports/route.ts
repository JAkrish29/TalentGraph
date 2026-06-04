import { NextResponse } from "next/server";
import { reports } from "@/lib/data/mock-data";
import { reportQuerySchema, requireApiAccess } from "@/lib/security/request-guard";

export async function GET(request: Request) {
  const unauthorized = requireApiAccess(request);
  if (unauthorized) return unauthorized;

  const url = new URL(request.url);
  const parsed = reportQuerySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return NextResponse.json({ error: "Invalid report query" }, { status: 400 });

  const filteredReports = reports
    .filter((report) => !parsed.data.candidateId || report.candidateId === parsed.data.candidateId)
    .slice(0, parsed.data.limit);

  return NextResponse.json({ reports: filteredReports });
}
