"use client";

import { useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";

export function ReportExportButton({ title, summary }: { title: string; summary: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function exportReport() {
    setStatus("loading");
    const content = `HireMind AI Report\n\n${title}\n\n${summary}\n\nGenerated in mock certification mode.`;
    window.setTimeout(() => {
      setStatus("success");
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${title.toLowerCase().replaceAll(" ", "-")}.txt`;
      anchor.click();
      URL.revokeObjectURL(url);
    }, 100);
  }

  return (
    <button
      type="button"
      onClick={exportReport}
      aria-live="polite"
      className="focus-ring inline-flex items-center gap-2 border border-slate-700 px-3 py-2 text-xs text-slate-300"
    >
      {status === "loading" && <Loader2 className="size-3.5 animate-spin" />}
      {status === "success" ? <CheckCircle2 className="size-3.5 text-teal" /> : <Download className="size-3.5" />}
      {status === "success" ? "Exported" : "Export"}
    </button>
  );
}
