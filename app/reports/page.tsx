import { FileText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { ReportExportButton } from "@/components/report-export-button";
import { reports } from "@/lib/data/mock-data";

export default function ReportsPage() {
  return (
    <AppShell>
      <section className="workspace min-h-[calc(100vh-6rem)]">
        <header className="border-b border-slate-800 p-4">
          <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Report production</div>
          <h1 className="mt-1 text-2xl font-semibold">Decision packet queue</h1>
          <p className="mt-2 text-sm text-slate-400">Reports are treated as artifacts in a review workflow, not static cards.</p>
        </header>
        <div className="grid grid-cols-[1.2fr_1fr_140px] border-b border-slate-800 px-4 py-2 text-xs uppercase tracking-[0.14em] text-slate-600">
          <span>Packet</span>
          <span>Summary</span>
          <span>Action</span>
        </div>
        {reports.slice(0, 12).map((report) => (
          <div key={report.id} className="row-hover grid grid-cols-[1.2fr_1fr_140px] items-center border-b border-slate-800 px-4 py-4 text-sm">
            <div className="flex min-w-0 items-center gap-3">
              <FileText className="size-4 text-slate-500" />
              <span className="truncate font-medium text-slate-200">{report.title}</span>
            </div>
            <p className="truncate text-slate-500">{report.summary}</p>
            <ReportExportButton title={report.title} summary={report.summary} />
          </div>
        ))}
      </section>
    </AppShell>
  );
}
