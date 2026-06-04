"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type ActionButtonProps = {
  label: string;
  successLabel: string;
  className?: string;
  align?: "left" | "center";
};

export function ActionButton({ label, successLabel, className = "", align = "center" }: ActionButtonProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function runAction() {
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 450);
  }

  return (
    <button
      type="button"
      onClick={runAction}
      aria-live="polite"
      className={`focus-ring inline-flex items-center gap-2 border px-3 py-2 text-sm ${align === "left" ? "justify-start text-left" : "justify-center"} ${className}`}
    >
      {status === "loading" && <Loader2 className="size-3.5 animate-spin" />}
      {status === "success" && <CheckCircle2 className="size-3.5 text-teal" />}
      {status === "success" ? successLabel : label}
    </button>
  );
}
