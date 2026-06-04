import type { Candidate, InterviewTranscript, JobDescription } from "@/lib/types";

export const jobs: JobDescription[] = [
  {
    id: "job-ai-platform-staff",
    title: "Staff AI Platform Engineer",
    department: "AI Infrastructure",
    level: "Staff",
    location: "San Francisco / Remote",
    requiredSkills: ["TypeScript", "LLM orchestration", "Python", "distributed systems", "evaluation"],
    niceToHaveSkills: ["LangGraph", "voice AI", "Supabase", "retrieval", "observability"],
    description: "Own agentic workflow systems that help recruiters evaluate candidates with traceable evidence."
  },
  {
    id: "job-product-designer",
    title: "Principal Product Designer, Hiring Intelligence",
    department: "Product Design",
    level: "Principal",
    location: "New York / Remote",
    requiredSkills: ["systems design", "research", "prototyping", "design systems", "analytics"],
    niceToHaveSkills: ["AI UX", "enterprise software", "motion design", "accessibility"],
    description: "Design premium recruiter-first intelligence workflows for executive hiring teams."
  }
];

const stages = ["Applied", "Screen", "Interview", "Panel", "Offer"] as const;
const names = [
  "Maya Raman", "Ethan Brooks", "Aisha Chen", "Noah Patel", "Sofia Alvarez",
  "Liam O'Connor", "Priya Shah", "Daniel Kim", "Amara Okafor", "Lucas Moreau"
];

export const candidates: Candidate[] = Array.from({ length: 50 }, (_, index) => {
  const base = 62 + ((index * 7) % 31);
  const stage = stages[index % stages.length];
  return {
    id: `cand-${String(index + 1).padStart(2, "0")}`,
    name: names[index % names.length],
    email: `candidate${index + 1}@example.com`,
    location: ["San Francisco", "New York", "London", "Bengaluru", "Toronto"][index % 5],
    title: ["Senior ML Engineer", "AI Product Designer", "Recruiting Ops Lead", "Platform Engineer"][index % 4],
    stage,
    avatarHue: ["#7C3AED", "#14B8A6", "#22C55E", "#F59E0B"][index % 4],
    skills: ["TypeScript", "LLM workflows", "React", "Evaluation", "Voice AI", "Supabase"].slice(0, 3 + (index % 4)),
    highlights: [
      "Led production AI workflow rollout across multiple teams",
      "Strong evidence of structured problem solving",
      "Clear cross-functional communication patterns"
    ],
    risks: index % 3 === 0 ? ["Limited direct voice AI production exposure"] : ["Needs calibration on enterprise compliance"],
    scores: {
      fit: base,
      interview: base - 4 + (index % 8),
      hiring: base - 2 + (index % 6),
      risk: 18 + (index % 32)
    },
    timeline: [
      { label: "Resume parsed", date: "2026-05-18", status: "done" },
      { label: "JD match complete", date: "2026-05-19", status: "done" },
      { label: `${stage} review`, date: "2026-05-22", status: "active" },
      { label: "Recommendation approval", date: "2026-05-26", status: "pending" }
    ]
  };
});

export const transcripts: InterviewTranscript[] = candidates.map((candidate, index) => ({
  id: `transcript-${candidate.id}`,
  candidateId: candidate.id,
  jobId: jobs[index % jobs.length].id,
  speakingPace: 128 + (index % 18),
  confidence: 72 + (index % 21),
  turns: [
    { speaker: "agent", text: "Walk me through a high-stakes technical decision you owned.", seconds: 8 },
    { speaker: "candidate", text: "I led a migration from brittle prompt chains to a typed workflow with retries, trace logs, and evaluator gates.", seconds: 52 },
    { speaker: "agent", text: "How did you measure quality?", seconds: 6 },
    { speaker: "candidate", text: "We tracked factuality, latency, override rate, and recruiter satisfaction, then reviewed edge cases weekly.", seconds: 45 }
  ]
}));

export const reports = candidates.map((candidate) => ({
  id: `report-${candidate.id}`,
  candidateId: candidate.id,
  title: `${candidate.name} hiring recommendation`,
  summary: `${candidate.name} is a ${candidate.scores.hiring >= 82 ? "high-confidence" : "promising"} candidate with strong fit signals and reviewable risk factors.`
}));
