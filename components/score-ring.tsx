export function ScoreRing({ score, label, tone = "#7C3AED" }: { score: number; label: string; tone?: string }) {
  return (
    <div className="py-2" role="group" aria-label={`${label}: ${score} out of 100`}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</div>
        <div className="font-mono text-sm text-slate-200">{score}</div>
      </div>
      <div className="h-1.5 bg-slate-800" aria-hidden="true">
        <div className="h-full" style={{ width: `${score}%`, backgroundColor: tone }} />
      </div>
    </div>
  );
}
