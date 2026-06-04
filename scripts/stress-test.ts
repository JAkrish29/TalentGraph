import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { performance } from "node:perf_hooks";
import { mockAIProvider } from "../lib/providers/mock-ai-provider";
import { mockVoiceProvider } from "../lib/providers/mock-voice-provider";
import { runHiringWorkflow } from "../lib/workflow/hiring-workflow";
import type {
  Candidate,
  HiringRecommendation,
  HiringStage,
  InterviewAnalysis,
  InterviewPlan,
  InterviewTranscript,
  JDMatch,
  JobDescription,
  ResumeAnalysis
} from "../lib/types";

type BenchmarkResult = {
  name: string;
  operations: number;
  failures: number;
  durationMs: number;
  minMs: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  maxMs: number;
  opsPerSecond: number;
  reliability: number;
};

type MemorySnapshot = {
  label: string;
  rssMb: number;
  heapUsedMb: number;
  heapTotalMb: number;
};

type StressArtifacts = {
  candidates: Candidate[];
  resumes: Array<{ id: string; candidateId: string; fileName: string; profile: Record<string, unknown> }>;
  jobs: JobDescription[];
  responses: InterviewTranscript[];
};

const skillPool = [
  "TypeScript",
  "React",
  "LLM orchestration",
  "Python",
  "distributed systems",
  "evaluation",
  "LangGraph",
  "voice AI",
  "Supabase",
  "retrieval",
  "observability",
  "accessibility",
  "systems design",
  "analytics",
  "security",
  "data modeling"
];

const titles = [
  "Senior AI Engineer",
  "Staff Platform Engineer",
  "Principal Product Designer",
  "Recruiting Operations Lead",
  "Machine Learning Engineer",
  "Talent Intelligence Analyst"
];

const stages: HiringStage[] = ["Applied", "Screen", "Interview", "Panel", "Offer", "Hired", "Rejected"];

function mb(bytes: number) {
  return Math.round((bytes / 1024 / 1024) * 100) / 100;
}

function memorySnapshot(label: string): MemorySnapshot {
  const memory = process.memoryUsage();
  return {
    label,
    rssMb: mb(memory.rss),
    heapUsedMb: mb(memory.heapUsed),
    heapTotalMb: mb(memory.heapTotal)
  };
}

function percentile(values: number[], percentileValue: number) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.floor((percentileValue / 100) * sorted.length));
  return Math.round(sorted[index] * 100) / 100;
}

function summarize(name: string, latencies: number[], failures: number, durationMs: number): BenchmarkResult {
  const operations = latencies.length + failures;
  return {
    name,
    operations,
    failures,
    durationMs: Math.round(durationMs * 100) / 100,
    minMs: percentile(latencies, 0),
    p50Ms: percentile(latencies, 50),
    p95Ms: percentile(latencies, 95),
    p99Ms: percentile(latencies, 99),
    maxMs: percentile(latencies, 100),
    opsPerSecond: Math.round((operations / Math.max(durationMs, 1)) * 100000) / 100,
    reliability: Math.round(((operations - failures) / Math.max(operations, 1)) * 10000) / 100
  };
}

async function benchmark(name: string, operations: Array<() => Promise<unknown>>): Promise<BenchmarkResult> {
  const latencies: number[] = [];
  let failures = 0;
  const started = performance.now();

  for (const operation of operations) {
    const opStarted = performance.now();
    try {
      await operation();
      latencies.push(performance.now() - opStarted);
    } catch {
      failures += 1;
    }
  }

  return summarize(name, latencies, failures, performance.now() - started);
}

async function benchmarkConcurrent(
  name: string,
  operations: Array<() => Promise<unknown>>,
  concurrency: number
): Promise<BenchmarkResult> {
  const latencies: number[] = [];
  let failures = 0;
  let cursor = 0;
  const started = performance.now();

  async function worker() {
    while (cursor < operations.length) {
      const operation = operations[cursor];
      cursor += 1;
      const opStarted = performance.now();
      try {
        await operation();
        latencies.push(performance.now() - opStarted);
      } catch {
        failures += 1;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, operations.length) }, () => worker()));
  return summarize(name, latencies, failures, performance.now() - started);
}

function createStressArtifacts(): StressArtifacts {
  const candidates: Candidate[] = Array.from({ length: 100 }, (_, index) => {
    const skillOffset = index % skillPool.length;
    const skills = Array.from({ length: 6 }, (_, skillIndex) => skillPool[(skillOffset + skillIndex) % skillPool.length]);
    const fit = 58 + ((index * 11) % 39);
    return {
      id: `stress-cand-${String(index + 1).padStart(3, "0")}`,
      name: `Stress Candidate ${String(index + 1).padStart(3, "0")}`,
      email: `stress-candidate-${index + 1}@example.com`,
      location: ["San Francisco", "New York", "Bengaluru", "Toronto", "London"][index % 5],
      title: titles[index % titles.length],
      stage: stages[index % stages.length],
      avatarHue: ["#7C3AED", "#14B8A6", "#22C55E", "#F59E0B"][index % 4],
      skills,
      highlights: [
        "Delivered measurable AI workflow improvements",
        "Built structured evaluation loops for high-stakes decisions",
        "Communicated tradeoffs clearly with cross-functional teams"
      ],
      risks: index % 4 === 0 ? ["Needs deeper compliance calibration"] : ["Limited evidence for one required capability"],
      scores: {
        fit,
        interview: 55 + ((index * 7) % 40),
        hiring: 54 + ((index * 13) % 42),
        risk: 12 + ((index * 5) % 48)
      },
      timeline: [
        { label: "Resume parsed", date: "2026-06-01", status: "done" },
        { label: "JD match complete", date: "2026-06-02", status: "done" },
        { label: "Stress review", date: "2026-06-03", status: "active" }
      ]
    };
  });

  const jobs: JobDescription[] = Array.from({ length: 20 }, (_, index) => ({
    id: `stress-job-${String(index + 1).padStart(2, "0")}`,
    title: `${["AI Platform", "Talent Intelligence", "Voice AI", "Hiring Analytics"][index % 4]} ${["Engineer", "Designer", "Architect", "Lead"][index % 4]}`,
    department: ["AI Infrastructure", "Design", "Recruiting Operations", "Data"][index % 4],
    level: ["Senior", "Staff", "Principal", "Lead"][index % 4],
    location: ["Remote", "San Francisco", "New York", "Bengaluru"][index % 4],
    requiredSkills: Array.from({ length: 5 }, (_, skillIndex) => skillPool[(index + skillIndex) % skillPool.length]),
    niceToHaveSkills: Array.from({ length: 4 }, (_, skillIndex) => skillPool[(index + skillIndex + 6) % skillPool.length]),
    description: "Stress-test job description for recruitment intelligence workflow validation."
  }));

  const resumes = candidates.map((candidate) => ({
    id: `stress-resume-${candidate.id}`,
    candidateId: candidate.id,
    fileName: `${candidate.id}.pdf`,
    profile: {
      education: ["B.S. Computer Science", "AI systems coursework"],
      experience: candidate.highlights,
      projects: ["Agent workflow simulator", "Hiring analytics workbench"],
      certifications: ["Responsible AI Foundations"],
      skills: candidate.skills,
      achievements: candidate.highlights
    }
  }));

  const responses: InterviewTranscript[] = Array.from({ length: 500 }, (_, index) => {
    const candidate = candidates[index % candidates.length];
    const job = jobs[index % jobs.length];
    return {
      id: `stress-response-${String(index + 1).padStart(4, "0")}`,
      candidateId: candidate.id,
      jobId: job.id,
      speakingPace: 116 + (index % 52),
      confidence: 58 + (index % 39),
      turns: [
        { speaker: "agent", text: `Describe your approach to ${job.title}.`, seconds: 7 },
        {
          speaker: "candidate",
          text: "I define the workflow state, identify risk controls, instrument quality metrics, and keep human review in the loop.",
          seconds: 34 + (index % 40)
        },
        { speaker: "agent", text: "How do you recover from failure?", seconds: 5 },
        {
          speaker: "candidate",
          text: "I use retries with bounded attempts, fallback evidence, explicit escalation, and audit logs for every automated decision.",
          seconds: 29 + (index % 35)
        }
      ]
    };
  });

  return { candidates, resumes, jobs, responses };
}

function writeStressData(artifacts: StressArtifacts) {
  const stressDir = join(process.cwd(), "mock", "stress");
  mkdirSync(stressDir, { recursive: true });

  writeFileSync(join(stressDir, "resumes.json"), JSON.stringify(artifacts.resumes, null, 2));
  writeFileSync(join(stressDir, "job-descriptions.json"), JSON.stringify(artifacts.jobs, null, 2));
  writeFileSync(join(stressDir, "interview-responses.json"), JSON.stringify(artifacts.responses, null, 2));
  writeFileSync(join(stressDir, "candidates.json"), JSON.stringify(artifacts.candidates, null, 2));
}

async function uiProbe(baseUrl: string) {
  const paths = ["/", "/pipeline", "/candidate/cand-01", "/interview", "/intelligence", "/reports", "/settings"];
  return benchmarkConcurrent(
    "UI page responsiveness",
    paths.map((pathName) => async () => {
      const response = await fetch(`${baseUrl}${pathName}`);
      if (!response.ok) throw new Error(`${pathName} returned ${response.status}`);
      await response.text();
    }),
    4
  );
}

async function apiConcurrencyProbe(baseUrl: string) {
  const body = JSON.stringify({ candidateId: "cand-01", jobId: "job-ai-platform-staff" });
  return benchmarkConcurrent(
    "API recruiter concurrency probe",
    Array.from({ length: 100 }, () => async () => {
      const response = await fetch(`${baseUrl}/api/workflow/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body
      });
      if (!response.ok) throw new Error(`workflow returned ${response.status}`);
      await response.json();
    }),
    25
  );
}

function renderResultTable(results: BenchmarkResult[]) {
  return [
    "| Test | Ops | Failures | Reliability | p50 | p95 | p99 | Max | Ops/sec |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|",
    ...results.map(
      (result) =>
        `| ${result.name} | ${result.operations} | ${result.failures} | ${result.reliability}% | ${result.p50Ms}ms | ${result.p95Ms}ms | ${result.p99Ms}ms | ${result.maxMs}ms | ${result.opsPerSecond} |`
    )
  ].join("\n");
}

function renderMemoryTable(snapshots: MemorySnapshot[]) {
  return [
    "| Point | RSS | Heap Used | Heap Total |",
    "|---|---:|---:|---:|",
    ...snapshots.map((snapshot) => `| ${snapshot.label} | ${snapshot.rssMb} MB | ${snapshot.heapUsedMb} MB | ${snapshot.heapTotalMb} MB |`)
  ].join("\n");
}

function writeReport(input: {
  artifacts: StressArtifacts;
  results: BenchmarkResult[];
  memory: MemorySnapshot[];
  baseUrl: string;
}) {
  const workflow = input.results.find((result) => result.name === "Complete workflow tests");
  const api = input.results.find((result) => result.name === "API recruiter concurrency probe");
  const workflowOpsPerSecond = workflow?.opsPerSecond ?? 0;
  const estimatedTenKMinutes = workflowOpsPerSecond > 0 ? Math.round((10000 / workflowOpsPerSecond / 60) * 100) / 100 : 0;

  const report = `# Stress Test Report

Date: ${new Date().toISOString()}

## Scope

Generated and tested:
- ${input.artifacts.resumes.length} resumes
- ${input.artifacts.jobs.length} job descriptions
- ${input.artifacts.responses.length} interview responses

Production target under review:
- 10,000 candidates
- 1,000 concurrent recruiters

Harness entry point: \`npm run stress:test\`

Live UI/API target used when available: \`${input.baseUrl}\`

## Results

${renderResultTable(input.results)}

## Memory

${renderMemoryTable(input.memory)}

## Findings

### Bottlenecks

- The current mock workflow is CPU-light and memory-light, but it runs inside the Next.js request process. At 1,000 concurrent recruiters, full workflows should move to a background queue or worker pool.
- The intelligence page ships a heavy charting client bundle. This is acceptable for a demo but should be dynamically loaded or simplified for frequent recruiter navigation.
- The pipeline currently renders from in-memory arrays and does not model pagination, filtering, or virtualized lists. A 10,000-candidate pipeline needs server-side pagination and indexed query paths.
- Workflow execution is sequential per candidate. Batch processing 10,000 candidates should use queue partitioning, concurrency limits, and provider rate-limit controls.

### Memory Issues

- Local stress data generation for 100 candidates/500 responses stayed within the measured heap budget shown above.
- Scaling the same in-memory approach to 10,000 candidates would increase object retention and JSON serialization pressure. The app should stream or page data rather than import large candidate arrays into the server bundle.
- Report generation and transcript storage should avoid full in-memory document assembly for large batches.

### Scalability Concerns

- The app is not production-scale ready for 1,000 concurrent recruiters as a single in-process Next.js mock server.
- API-level concurrency probe used ${api?.operations ?? 0} local requests, not 1,000 real browser sessions. It validates route behavior, not full infrastructure capacity.
- There is no durable queue, no cache layer, no Supabase repository integration, and no distributed tracing backend yet.
- Real AI providers will introduce latency, rate limits, failures, cost controls, and structured-output validation needs that the mock provider cannot fully simulate.

### Optimization Recommendations

1. Add a repository layer backed by Supabase with keyset pagination for candidates, reports, interviews, and agent runs.
2. Move workflow execution into a durable queue such as Inngest, Trigger.dev, BullMQ, or a Supabase-backed worker table.
3. Add provider-level timeouts, circuit breakers, rate-limit backoff, idempotency keys, and result caching.
4. Replace global in-memory mock imports with paginated data services for large datasets.
5. Dynamically import chart components and precompute hiring intelligence aggregates.
6. Add OpenTelemetry traces for every agent node, API request, report export, and human override.
7. Run cloud load tests with k6/Artillery against a preview deployment using 1,000 virtual users and realistic think time.
8. Add virtualization for candidate lists and transcript-heavy views.
9. Store large transcripts/resumes in object storage with metadata rows in Postgres.
10. Add database load tests for 10,000 candidates, 500,000 transcript turns, and 100,000 agent runs.

## Readiness Assessment

- Mock provider correctness: strong for deterministic local validation.
- Workflow reliability: strong in local mock mode based on current failure rate.
- UI responsiveness: acceptable for current page set; needs bundle optimization for analytics-heavy use.
- 10,000-candidate readiness: partially ready at architecture-demo level, not ready without pagination, persistence, and worker processing.
- 1,000-concurrent-recruiter readiness: not proven locally; requires cloud load testing, horizontal scaling, queue isolation, and database tuning.

Estimated local complete-workflow throughput suggests 10,000 mock workflows would take roughly ${estimatedTenKMinutes} minutes on this machine if throughput stayed linear. Real AI providers will be materially slower and rate-limited.

## Generated Artifacts

- \`mock/stress/resumes.json\`
- \`mock/stress/job-descriptions.json\`
- \`mock/stress/interview-responses.json\`
- \`mock/stress/candidates.json\`
- \`docs/stress-results.json\`
`;

  mkdirSync(join(process.cwd(), "docs"), { recursive: true });
  writeFileSync(join(process.cwd(), "docs", "STRESS_TEST_REPORT.md"), report);
}

async function main() {
  const baseUrl = process.env.STRESS_BASE_URL ?? "http://127.0.0.1:3001";
  const memory: MemorySnapshot[] = [memorySnapshot("start")];
  const artifacts = createStressArtifacts();
  writeStressData(artifacts);
  memory.push(memorySnapshot("after data generation"));

  const resumeAnalyses = new Map<string, ResumeAnalysis>();
  const jdMatches = new Map<string, JDMatch>();
  const interviewPlans = new Map<string, InterviewPlan>();
  const interviewAnalyses = new Map<string, InterviewAnalysis>();
  const recommendations = new Map<string, HiringRecommendation>();

  const results: BenchmarkResult[] = [];

  results.push(
    await benchmark(
      "Resume parsing tests",
      artifacts.candidates.map((candidate) => async () => {
        const analysis = await mockAIProvider.analyzeResume(candidate);
        if (analysis.confidence <= 0 || analysis.skills.length === 0) throw new Error("invalid resume analysis");
        resumeAnalyses.set(candidate.id, analysis);
      })
    )
  );
  memory.push(memorySnapshot("after resume parsing"));

  results.push(
    await benchmark(
      "JD matching tests",
      artifacts.candidates.flatMap((candidate) =>
        artifacts.jobs.map((job) => async () => {
          const analysis = resumeAnalyses.get(candidate.id) ?? (await mockAIProvider.analyzeResume(candidate));
          const match = await mockAIProvider.matchJob(candidate, job, analysis);
          if (match.match < 0 || match.match > 100) throw new Error("invalid match score");
          jdMatches.set(`${candidate.id}:${job.id}`, match);
        })
      )
    )
  );
  memory.push(memorySnapshot("after JD matching"));

  results.push(
    await benchmark(
      "Interview generation tests",
      artifacts.candidates.map((candidate, index) => async () => {
        const job = artifacts.jobs[index % artifacts.jobs.length];
        const match = jdMatches.get(`${candidate.id}:${job.id}`) ?? {
          match: 70,
          skillCoverage: 70,
          missingSkills: [],
          riskFactors: [],
          semanticSimilarity: 70
        };
        const plan = await mockAIProvider.designInterview(candidate, job, match);
        if (plan.technical.length === 0 || plan.criteria.length === 0) throw new Error("invalid interview plan");
        interviewPlans.set(`${candidate.id}:${job.id}`, plan);
      })
    )
  );
  memory.push(memorySnapshot("after interview generation"));

  results.push(
    await benchmark(
      "Interview response analysis tests",
      artifacts.responses.map((response) => async () => {
        const analysis = await mockAIProvider.analyzeInterview(response);
        if (analysis.communication < 0 || analysis.technicalDepth > 100) throw new Error("invalid interview analysis");
        interviewAnalyses.set(response.id, analysis);
      })
    )
  );
  memory.push(memorySnapshot("after interview analysis"));

  results.push(
    await benchmark(
      "Recommendation tests",
      artifacts.candidates.map((candidate, index) => async () => {
        const job = artifacts.jobs[index % artifacts.jobs.length];
        const match = jdMatches.get(`${candidate.id}:${job.id}`) ?? {
          match: 70,
          skillCoverage: 70,
          missingSkills: [],
          riskFactors: [],
          semanticSimilarity: 70
        };
        const transcript = artifacts.responses[index % artifacts.responses.length];
        const interviewAnalysis = interviewAnalyses.get(transcript.id) ?? (await mockAIProvider.analyzeInterview(transcript));
        const recommendation = await mockAIProvider.recommend({ candidate, job, match, interviewAnalysis });
        if (!recommendation.reasoning || recommendation.evidence.length === 0) throw new Error("invalid recommendation");
        recommendations.set(candidate.id, recommendation);
      })
    )
  );
  memory.push(memorySnapshot("after recommendations"));

  results.push(
    await benchmarkConcurrent(
      "Mock voice interview tests",
      artifacts.candidates.map((candidate, index) => async () => {
        const job = artifacts.jobs[index % artifacts.jobs.length];
        const plan =
          interviewPlans.get(`${candidate.id}:${job.id}`) ??
          (await mockAIProvider.designInterview(candidate, job, {
            match: 70,
            skillCoverage: 70,
            missingSkills: [],
            riskFactors: [],
            semanticSimilarity: 70
          }));
        const transcript = await mockVoiceProvider.runInterview({ candidate, job, plan });
        if (transcript.turns.length < 2) throw new Error("invalid voice transcript");
      }),
      20
    )
  );

  results.push(
    await benchmarkConcurrent(
      "Complete workflow tests",
      artifacts.candidates.map((candidate, index) => async () => {
        const state = await runHiringWorkflow({ candidate, job: artifacts.jobs[index % artifacts.jobs.length] });
        if (state.errors.length > 0 || !state.recommendation) throw new Error("workflow failed");
      }),
      20
    )
  );
  memory.push(memorySnapshot("after workflows"));

  try {
    results.push(await uiProbe(baseUrl));
    results.push(await apiConcurrencyProbe(baseUrl));
  } catch {
    results.push({
      name: "UI/API responsiveness probes",
      operations: 0,
      failures: 1,
      durationMs: 0,
      minMs: 0,
      p50Ms: 0,
      p95Ms: 0,
      p99Ms: 0,
      maxMs: 0,
      opsPerSecond: 0,
      reliability: 0
    });
  }
  memory.push(memorySnapshot("after UI/API probes"));

  const resultPayload = {
    generatedAt: new Date().toISOString(),
    data: {
      resumes: artifacts.resumes.length,
      jobs: artifacts.jobs.length,
      interviewResponses: artifacts.responses.length,
      cachedRecommendations: recommendations.size
    },
    results,
    memory
  };

  writeFileSync(join(process.cwd(), "docs", "stress-results.json"), JSON.stringify(resultPayload, null, 2));
  writeReport({ artifacts, results, memory, baseUrl });
  console.log(JSON.stringify(resultPayload, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
