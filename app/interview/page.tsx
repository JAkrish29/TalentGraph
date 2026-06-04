import { Activity, Brain, Mic2, Radio, Waves } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { ActionButton } from "@/components/action-button";
import { candidates, jobs, transcripts } from "@/lib/data/mock-data";

export default function InterviewPage() {
  const candidate = candidates[0];
  const job = jobs[0];
  const transcript = transcripts[0];
  return (
    <AppShell>
      <section className="workspace grid min-h-[calc(100vh-6rem)] grid-rows-[auto_1fr]">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-4 py-3">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
              <Mic2 className="size-3.5" />
              Interview mission control
            </div>
            <h1 className="mt-1 text-2xl font-semibold">Live evaluation room</h1>
          </div>
          <div className="flex items-center gap-2 border border-danger/40 px-3 py-2 text-sm text-danger">
            <Radio className="size-4" />
            mock live
          </div>
        </header>

        <div className="grid min-h-0 lg:grid-cols-[300px_1fr_360px]">
          <aside className="border-b border-slate-800 p-4 lg:border-b-0 lg:border-r">
            <div>
              <h2 className="text-xl font-semibold">{candidate.name}</h2>
              <p className="text-sm text-slate-400">{job.title}</p>
            </div>
            <div className="mt-6 border-y border-slate-800 py-4">
              <div className="mb-4 flex items-center gap-3">
                <Waves className="size-8 text-slate-400" />
                <div>
                  <div className="font-mono text-2xl">{transcript.speakingPace}</div>
                  <div className="text-xs text-slate-500">words per minute</div>
                </div>
              </div>
              <div className="h-1.5 bg-slate-800">
                <div className="h-full bg-teal" style={{ width: `${transcript.confidence}%` }} />
              </div>
              <div className="mt-2 text-xs text-slate-500">{transcript.confidence}% confidence signal</div>
            </div>

            <div className="mt-6">
              <div className="mb-3 text-xs uppercase tracking-[0.18em] text-slate-500">Question flow</div>
              {["System design", "Failure recovery", "Responsible AI", "Stakeholder judgment"].map((step, index) => (
                <div key={step} className="grid grid-cols-[22px_1fr] gap-3 border-b border-slate-800 py-3 text-sm">
                  <span className="font-mono text-xs text-slate-600">{index + 1}</span>
                  <span className={index <= 1 ? "text-slate-200" : "text-slate-500"}>{step}</span>
                </div>
              ))}
            </div>
          </aside>

          <main className="min-w-0 border-b border-slate-800 lg:border-b-0 lg:border-r">
            <div className="border-b border-slate-800 px-4 py-3">
              <h2 className="font-medium">Transcript stream</h2>
              <p className="mt-1 text-xs text-slate-500">Responses are captured as evaluation evidence in real time.</p>
            </div>
            <div className="divide-y divide-slate-800">
              {transcript.turns.map((turn, index) => (
                <div key={index} className="grid grid-cols-[120px_1fr_80px] px-4 py-4 text-sm">
                  <div className="text-xs uppercase tracking-[0.16em] text-slate-600">{turn.speaker}</div>
                  <div className="text-slate-300">{turn.text}</div>
                  <div className="text-right font-mono text-xs text-slate-600">{turn.seconds}s</div>
                </div>
              ))}
            </div>
          </main>

          <aside className="p-4">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium">
              <Brain className="size-4 text-slate-500" />
              Agent thinking
            </div>
            <div className="space-y-4">
              {[
                ["Communication", "Candidate explains tradeoffs without over-claiming."],
                ["Technical depth", "Probe recovery and evaluator gates before scoring."],
                ["Leadership", "Evidence suggests structured stakeholder handling."]
              ].map(([label, text], index) => (
                <div key={label} className="border-l border-slate-700 pl-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Activity className="size-3.5 text-teal" />
                    {label}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
                  <div className="mt-2 h-1 bg-slate-800">
                    <div className="h-full bg-slate-300" style={{ width: `${76 + index * 6}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <ActionButton
              label="Generate follow-up question"
              successLabel="Follow-up generated"
              align="left"
              className="mt-6 w-full border-slate-700 text-slate-300"
            />
          </aside>
        </div>
      </section>
    </AppShell>
  );
}
