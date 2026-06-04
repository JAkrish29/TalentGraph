import type { InterviewPlan, InterviewTranscript, Candidate, JobDescription } from "@/lib/types";

export type VoiceProvider = {
  runInterview(input: {
    candidate: Candidate;
    job: JobDescription;
    plan: InterviewPlan;
  }): Promise<InterviewTranscript>;
};

export function getVoiceProviderName() {
  return process.env.VOICE_PROVIDER ?? "mock";
}
