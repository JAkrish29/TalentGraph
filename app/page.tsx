import { Activity, ArrowRight, Bot, CheckCircle2, GitBranch, Timer } from "lucide-react";
import { AgentNetwork } from "@/components/agent-network";
import { AppShell } from "@/components/app-shell";
import { CandidateCard } from "@/components/candidate-card";
import { ResumeUpload } from "@/components/resume-upload";
import { candidates } from "@/lib/data/mock-data";

const workflow = ["Resume", "AI Analysis", "Interview", "Scoring", "Recommendation"];

export default function HomePage() {
  return (
    <AppShell>
      <section className="workspace grid min-h-[calc(100vh-6rem)] grid-rows-[auto_1fr]">
        <header className="grid gap-4 border-b border-slate-800 p-4 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
              <Activity className="size-3.5" />
              Recruiter command center
            </div>
            <h1 className="text-3xl font-semibold tracking-normal text-white">Today’s hiring workbench</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
              Compare candidates, inspect agent evidence, run interviews, and move decisions without leaving the workspace.
            </p>
          </div>
          <div className="grid grid-cols-3 divide-x divide-slate-800 border border-slate-800 text-sm">
            {[
              ["Active candidates", "50"],
              ["Open interviews", "12"],
              ["Needs decision", "7"]
            ].map(([label, value]) => (
              <div key={label} className="min-w-32 px-4 py-3">
                <div className="font-mono text-xl text-slate-100">{value}</div>
                <div className="mt-1 text-xs text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </header>

        <div className="grid min-h-0 lg:grid-cols-[320px_1fr_360px]">
          <aside className="border-b border-slate-800 p-4 lg:border-b-0 lg:border-r">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="font-medium">Intake queue</span>
              <span className="text-xs text-slate-500">drag ready</span>
            </div>
            <ResumeUpload />
            <div className="mt-6 space-y-3 text-sm">
              {["Resume parser ready", "JD matcher idle", "Interview designer queued"].map((item, index) => (
                <div key={item} className="flex items-center gap-3 border-b border-slate-800 pb-3">
                  <span className="size-2 rounded-full bg-slate-400" />
                  <span className="text-slate-300">{item}</span>
                  <span className="ml-auto font-mono text-xs text-slate-600">0{index + 1}</span>
                </div>
              ))}
            </div>
          </aside>

          <section className="min-w-0 border-b border-slate-800 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <h2 className="font-medium">Candidate operating list</h2>
                <p className="text-xs text-slate-500">Sorted by fit, risk, and pending recruiter action</p>
              </div>
              <a href="/pipeline" className="focus-ring flex items-center gap-2 border border-slate-700 px-3 py-2 text-xs text-slate-300">
                Open pipeline
                <ArrowRight className="size-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-[1.2fr_0.8fr_0.5fr_0.5fr] border-b border-slate-800 px-3 py-2 text-xs uppercase tracking-[0.14em] text-slate-600">
              <span>Candidate</span>
              <span>Market</span>
              <span>Stage</span>
              <span>Fit</span>
            </div>
            <div>
              {candidates.slice(0, 12).map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </div>
          </section>

          <aside className="p-4">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium">
              <Bot className="size-4 text-slate-400" />
              Agent activity
            </div>
            <AgentNetwork />
            <div className="mt-5 border border-slate-800">
              {workflow.map((step, index) => (
                <div key={step} className="flex items-center gap-3 border-b border-slate-800 px-3 py-3 text-sm last:border-b-0">
                  <span className="font-mono text-xs text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                  <GitBranch className="size-3.5 text-slate-500" />
                  <span>{step}</span>
                  {index < 2 && <CheckCircle2 className="ml-auto size-4 text-teal" />}
                  {index >= 2 && <Timer className="ml-auto size-4 text-slate-600" />}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </AppShell>
  );
}
