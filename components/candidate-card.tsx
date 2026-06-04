import Link from "next/link";
import type { Candidate } from "@/lib/types";

export function CandidateCard({ candidate }: { candidate: Candidate }) {
  return (
    <Link
      href={`/candidate/${candidate.id}`}
      aria-label={`Open ${candidate.name} candidate workspace`}
      className="row-hover focus-ring grid grid-cols-[1.2fr_0.8fr_0.5fr_0.5fr] items-center gap-3 border-b border-slate-800 px-3 py-3 text-sm"
    >
      <div className="min-w-0">
        <div className="truncate font-medium text-slate-100">{candidate.name}</div>
        <div className="truncate text-xs text-slate-500">{candidate.title}</div>
      </div>
      <div className="truncate text-slate-400">{candidate.location}</div>
      <div className="text-slate-300">{candidate.stage}</div>
      <div>
        <div className="h-1.5 bg-slate-800" aria-hidden="true">
          <div className="h-full bg-slate-300" style={{ width: `${candidate.scores.fit}%` }} />
        </div>
        <div className="mt-1 text-xs text-slate-500">{candidate.scores.fit}% fit</div>
      </div>
    </Link>
  );
}
