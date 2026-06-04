import { AppShell } from "@/components/app-shell";
import { CandidateCard } from "@/components/candidate-card";
import { candidates } from "@/lib/data/mock-data";

export default function PipelinePage() {
  const stages = ["Applied", "Screen", "Interview", "Panel", "Offer"];
  return (
    <AppShell>
      <section className="workspace min-h-[calc(100vh-6rem)]">
        <header className="grid gap-4 border-b border-slate-800 p-4 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Talent pipeline</div>
            <h1 className="mt-1 text-2xl font-semibold">Candidate movement board</h1>
            <p className="mt-2 text-sm text-slate-400">Designed for comparison and action, not card shuffling.</p>
          </div>
          <div className="grid grid-cols-5 divide-x divide-slate-800 border border-slate-800 text-center text-xs">
            {stages.map((stage) => (
              <div key={stage} className="px-2 py-3">
                <div className="font-mono text-lg text-slate-100">{candidates.filter((candidate) => candidate.stage === stage).length}</div>
                <div className="mt-1 truncate text-slate-500">{stage}</div>
              </div>
            ))}
          </div>
        </header>

        <div className="grid lg:grid-cols-[240px_1fr]">
          <aside className="border-b border-slate-800 p-4 lg:border-b-0 lg:border-r">
            <div className="mb-3 text-xs uppercase tracking-[0.18em] text-slate-500">Stage lanes</div>
            {stages.map((stage) => (
              <a key={stage} href={`#${stage}`} className="row-hover focus-ring flex items-center justify-between border-b border-slate-800 px-2 py-3 text-sm">
                <span>{stage}</span>
                <span className="font-mono text-xs text-slate-500">{candidates.filter((candidate) => candidate.stage === stage).length}</span>
              </a>
            ))}
          </aside>
          <main className="min-w-0">
            <div className="grid grid-cols-[1.2fr_0.8fr_0.5fr_0.5fr] border-b border-slate-800 px-3 py-2 text-xs uppercase tracking-[0.14em] text-slate-600">
              <span>Candidate</span>
              <span>Market</span>
              <span>Stage</span>
              <span>Fit</span>
            </div>
            {stages.map((stage) => (
              <section key={stage} id={stage} className="border-b border-slate-800">
                <div className="bg-slate-950 px-3 py-2 text-xs uppercase tracking-[0.18em] text-slate-500">{stage}</div>
                {candidates
                  .filter((candidate) => candidate.stage === stage)
                  .slice(0, 8)
                  .map((candidate) => (
                    <CandidateCard key={candidate.id} candidate={candidate} />
                  ))}
              </section>
            ))}
          </main>
        </div>
      </section>
    </AppShell>
  );
}
