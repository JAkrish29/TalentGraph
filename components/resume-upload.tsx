"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileUp, Loader2 } from "lucide-react";

export function ResumeUpload() {
  const [parsing, setParsing] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function startParse(fileName?: string) {
    setParsing(true);
    setDone(false);
    window.setTimeout(() => {
      setParsing(false);
      setDone(true);
    }, 1300);
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="sr-only"
        aria-label="Upload resume PDF or DOCX"
        onChange={(event) => startParse(event.target.files?.[0]?.name)}
      />
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      aria-live="polite"
      className="group flex min-h-48 w-full flex-col items-center justify-center border border-dashed border-slate-600 bg-[#0b1018] p-8 text-center transition hover:border-slate-400 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal"
    >
      <motion.div
        animate={parsing ? { rotate: 360 } : { rotate: 0 }}
        transition={{ repeat: parsing ? Infinity : 0, duration: 1.2, ease: "linear" }}
        className="mb-5 grid size-12 place-items-center border border-slate-700 bg-slate-950 text-slate-300"
      >
        {parsing ? <Loader2 className="size-7" /> : <FileUp className="size-7" />}
      </motion.div>
      <div className="text-lg font-semibold">{done ? "Resume parsed with 91% confidence" : "Select PDF or DOCX resume"}</div>
      <div className="mt-2 max-w-md text-sm text-slate-400">
        {parsing ? "Extracting education, experience, skills, projects, and achievements." : "Mock parser simulates upload, progress, and structured extraction."}
      </div>
      {parsing && (
        <div className="mt-5 h-1.5 w-64 overflow-hidden bg-slate-800">
          <motion.div className="h-full bg-slate-200" initial={{ width: "10%" }} animate={{ width: "91%" }} />
        </div>
      )}
    </button>
    </>
  );
}
