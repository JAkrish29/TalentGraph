import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, FileText, GitBranch, MessageSquare, Shield, Sparkles } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { AppShell } from "@/components/app-shell";
import { ScoreRing } from "@/components/score-ring";
import { candidates, jobs, transcripts } from "@/lib/data/mock-data";

export default async function CandidatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const candidate = candidates.find((item) => item.id === id);
  if (!candidate) notFound();
  const transcript = transcripts.find((item) => item.candidateId === candidate.id);
  const job = jobs[0];
  const evidence = [
    ["Resume", "Experience maps to AI workflow delivery", candidate.scores.fit],
    ["JD Match", `${candidate.skills.length} relevant skills detected`, candidate.scores.fit - 4],
    ["Interview", "Structured answers with evidence-backed tradeoffs", candidate.scores.interview],
    ["Risk", candidate.risks[0], 100 - candidate.scores.risk]
  ] as const;

  return (
    <AppShell>
      <section className="workspace grid min-h-[calc(100vh-6rem)] lg:grid-cols-[280px_minmax(0,1fr)_360px]">
        <aside className="border-b border-slate-800 p-4 lg:border-b-0 lg:border-r">
          <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Candidate context</div>
          <h1 className="mt-3 text-2xl font-semibold">{candidate.name}</h1>
          <p className="mt-1 text-sm text-slate-400">{candidate.title}</p>
          <p className="mt-1 text-sm text-slate-500">{candidate.location}</p>

          <div className="mt-6 border-y border-slate-800 py-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-slate-400">Role</span>
              <span className="text-right text-slate-200">{job.title}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Stage</span>
              <span className="text-slate-200">{candidate.stage}</span>
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <ScoreRing score={candidate.scores.fit} label="Fit" tone="#d7dde8" />
            <ScoreRing score={candidate.scores.interview} label="Interview" tone="#9aa6ba" />
            <ScoreRing score={candidate.scores.hiring} label="Decision" tone="#14B8A6" />
            <ScoreRing score={candidate.scores.risk} label="Risk" tone="#F59E0B" />
          </div>

          <div className="mt-6">
            <div className="mb-3 text-xs uppercase tracking-[0.18em] text-slate-500">Timeline</div>
            <div className="space-y-4">
              {candidate.timeline.map((item, index) => (
                <div key={item.label} className="grid grid-cols-[18px_1fr] gap-3 text-sm">
                  <div className="relative">
                    <span className="mt-1 block size-2 rounded-full bg-slate-300" />
                    {index < candidate.timeline.length - 1 && <span className="absolute left-[3px] top-4 h-8 w-px bg-slate-800" />}
                  </div>
                  <div>
                    <div className="text-slate-300">{item.label}</div>
                    <div className="text-xs text-slate-600">{item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
                <Sparkles className="size-3.5" />
                Evidence workspace
              </div>
              <h2 className="mt-1 text-xl font-semibold">Decision record</h2>
            </div>
            <div className="flex gap-2">
              <ActionButton label="Request follow-up" successLabel="Follow-up queued" className="border-slate-700 text-slate-300" />
              <ActionButton label="Approve review" successLabel="Review approved" className="border-teal/50 bg-teal/10 text-teal" />
            </div>
          </header>

          <div className="grid min-h-[620px] lg:grid-cols-[1fr_340px]">
            <section className="border-b border-slate-800 lg:border-b-0 lg:border-r">
              <div className="border-b border-slate-800 px-4 py-3">
                <h3 className="font-medium">Linked evidence</h3>
                <p className="mt-1 text-xs text-slate-500">Signals are shown as working evidence, not decorative score tiles.</p>
              </div>
              <div>
                {evidence.map(([source, summary, score]) => (
                  <details key={source} className="group border-b border-slate-800 px-4 py-4" open={source === "Interview"}>
                    <summary className="flex cursor-pointer list-none items-center gap-3">
                      <GitBranch className="size-4 text-slate-500" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-slate-200">{source}</div>
                        <div className="truncate text-sm text-slate-500">{summary}</div>
                      </div>
                      <div className="w-24">
                        <div className="h-1 bg-slate-800">
                          <div className="h-full bg-slate-300" style={{ width: `${score}%` }} />
                        </div>
                        <div className="mt-1 text-right font-mono text-xs text-slate-500">{score}</div>
                      </div>
                    </summary>
                    <div className="mt-4 grid gap-3 pl-7 text-sm text-slate-400 md:grid-cols-2">
                      {candidate.highlights.slice(0, 2).map((highlight) => (
                        <div key={highlight} className="border-l border-slate-700 pl-3">{highlight}</div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>

              <div className="px-4 py-4">
                <h3 className="mb-3 flex items-center gap-2 font-medium">
                  <MessageSquare className="size-4 text-slate-500" />
                  Transcript stream
                </h3>
                <div className="space-y-0 border border-slate-800">
                  {transcript?.turns.map((turn, index) => (
                    <div key={`${turn.speaker}-${index}`} className="grid grid-cols-[110px_1fr] border-b border-slate-800 text-sm last:border-b-0">
                      <div className="bg-slate-950 px-3 py-3 text-xs uppercase tracking-[0.16em] text-slate-600">{turn.speaker}</div>
                      <div className="px-3 py-3 text-slate-300">{turn.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <aside>
              <div className="border-b border-slate-800 px-4 py-3">
                <h3 className="font-medium">Decision support</h3>
                <p className="mt-1 text-xs text-slate-500">Human-readable reasoning and risk controls.</p>
              </div>
              <div className="divide-y divide-slate-800">
                <div className="p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium text-teal">
                    <CheckCircle2 className="size-4" />
                    Recommendation
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    Move to hiring manager review. Evidence is strong enough for a calibrated follow-up, with risk focused on compliance depth.
                  </p>
                </div>
                <div className="p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium text-warning">
                    <AlertTriangle className="size-4" />
                    Risks to resolve
                  </div>
                  <ul className="space-y-2 text-sm text-slate-400">
                    {candidate.risks.map((risk) => <li key={risk}>{risk}</li>)}
                  </ul>
                </div>
                <div className="p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <Shield className="size-4 text-slate-500" />
                    Review controls
                  </div>
                  <div className="space-y-2 text-sm text-slate-400">
                    <div>Evidence threshold: passed</div>
                    <div>Human approval: required</div>
                    <div>Audit trail: enabled</div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <FileText className="size-4 text-slate-500" />
                    Documents
                  </div>
                  <ActionButton label="Resume packet.pdf" successLabel="Document opened" align="left" className="w-full border-slate-700 text-slate-300" />
                </div>
              </div>
            </aside>
          </div>
        </main>
      </section>
    </AppShell>
  );
}
