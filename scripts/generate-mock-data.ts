import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { candidates, jobs, reports, transcripts } from "../lib/data/mock-data";

const mockDir = join(process.cwd(), "mock");
mkdirSync(mockDir, { recursive: true });

const resumes = candidates.map((candidate) => ({
  id: `resume-${candidate.id}`,
  candidateId: candidate.id,
  fileName: `${candidate.name.toLowerCase().replaceAll(" ", "-")}.pdf`,
  profile: {
    education: ["B.S. Computer Science", "AI Systems specialization"],
    experience: candidate.highlights,
    skills: candidate.skills,
    achievements: candidate.highlights,
    certifications: ["Responsible AI Foundations"]
  }
}));

const scores = candidates.map((candidate) => ({
  candidateId: candidate.id,
  fit: candidate.scores.fit,
  interview: candidate.scores.interview,
  hiring: candidate.scores.hiring,
  risk: candidate.scores.risk
}));

const files = {
  "resumes.json": resumes,
  "job-descriptions.json": Array.from({ length: 10 }, (_, index) => ({
    ...jobs[index % jobs.length],
    id: `job-${String(index + 1).padStart(2, "0")}`
  })),
  "interview-transcripts.json": transcripts,
  "candidate-scores.json": scores,
  "recruiter-reports.json": reports
};

for (const [fileName, payload] of Object.entries(files)) {
  writeFileSync(join(mockDir, fileName), JSON.stringify(payload, null, 2));
}

console.log(`Generated mock data in ${mockDir}`);
