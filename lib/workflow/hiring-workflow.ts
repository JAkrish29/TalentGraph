import { createAIProvider } from "@/lib/providers/external-ai-providers";
import { createVoiceProvider } from "@/lib/providers/external-voice-providers";
import type { Candidate, HiringWorkflowState, JobDescription, WorkflowTrace } from "@/lib/types";

type RunNodeOptions = {
  retries?: number;
  required?: boolean;
};

function trace(agent: string, status: WorkflowTrace["status"], message: string, attempt?: number): WorkflowTrace {
  return { agent, status, message, timestamp: new Date().toISOString(), attempt };
}

async function runNode<T>(
  state: HiringWorkflowState,
  agent: string,
  action: () => Promise<T>,
  assign: (value: T) => void,
  options: RunNodeOptions = {}
) {
  const retries = options.retries ?? 1;
  const required = options.required ?? true;

  for (let attempt = 1; attempt <= retries + 1; attempt += 1) {
    state.trace.push(trace(agent, attempt === 1 ? "started" : "retrying", `${agent} attempt ${attempt}`, attempt));
    try {
      const value = await action();
      assign(value);
      state.trace.push(trace(agent, "succeeded", `${agent} completed`, attempt));
      return;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown agent failure";
      state.errors.push(`${agent}: ${message}`);
      state.trace.push(trace(agent, "failed", message, attempt));

      if (attempt > retries) {
        if (required) throw error;
        return;
      }
    }
  }
}

function assertEvidenceReady(state: HiringWorkflowState) {
  const missing = [
    ["resume analysis", state.resumeAnalysis],
    ["JD match", state.jdMatch],
    ["interview plan", state.interviewPlan],
    ["transcript", state.transcript],
    ["interview analysis", state.interviewAnalysis]
  ]
    .filter(([, value]) => !value)
    .map(([label]) => label);

  if (missing.length > 0) {
    throw new Error(`Recommendation blocked because evidence is missing: ${missing.join(", ")}`);
  }
}

export async function runHiringWorkflow(input: {
  candidate: Candidate;
  job: JobDescription;
}): Promise<HiringWorkflowState> {
  const ai = createAIProvider();
  const voice = createVoiceProvider();
  const state: HiringWorkflowState = {
    candidate: input.candidate,
    job: input.job,
    trace: [],
    errors: []
  };

  await runNode(
    state,
    "Resume Intelligence Agent",
    () => ai.analyzeResume(input.candidate),
    (value) => {
      state.resumeAnalysis = value;
    },
    { retries: 2 }
  );

  await runNode(
    state,
    "JD Intelligence Agent",
    () => ai.matchJob(input.candidate, input.job, state.resumeAnalysis!),
    (value) => {
      state.jdMatch = value;
    },
    { retries: 2 }
  );

  await runNode(
    state,
    "Interview Design Agent",
    () => ai.designInterview(input.candidate, input.job, state.jdMatch!),
    (value) => {
      state.interviewPlan = value;
    },
    { retries: 1 }
  );

  await runNode(
    state,
    "AI Interview Agent",
    () => voice.runInterview({ candidate: input.candidate, job: input.job, plan: state.interviewPlan! }),
    (value) => {
      state.transcript = value;
    },
    { retries: 1 }
  );

  await runNode(
    state,
    "Interview Intelligence Agent",
    () => ai.analyzeInterview(state.transcript!),
    (value) => {
      state.interviewAnalysis = value;
    },
    { retries: 1 }
  );

  assertEvidenceReady(state);

  await runNode(
    state,
    "Hiring Recommendation Agent",
    () =>
      ai.recommend({
        candidate: input.candidate,
        job: input.job,
        match: state.jdMatch!,
        interviewAnalysis: state.interviewAnalysis!
      }),
    (value) => {
      state.recommendation = value;
    }
  );

  return state;
}
