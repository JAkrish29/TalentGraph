import type {
  Candidate,
  HiringRecommendation,
  InterviewAnalysis,
  InterviewPlan,
  InterviewTranscript,
  JDMatch,
  JobDescription,
  ResumeAnalysis
} from "@/lib/types";

export type AIProvider = {
  analyzeResume(candidate: Candidate): Promise<ResumeAnalysis>;
  matchJob(candidate: Candidate, job: JobDescription, resume: ResumeAnalysis): Promise<JDMatch>;
  designInterview(candidate: Candidate, job: JobDescription, match: JDMatch): Promise<InterviewPlan>;
  analyzeInterview(transcript: InterviewTranscript): Promise<InterviewAnalysis>;
  recommend(input: {
    candidate: Candidate;
    job: JobDescription;
    match: JDMatch;
    interviewAnalysis: InterviewAnalysis;
  }): Promise<HiringRecommendation>;
};

export function getAIProviderName() {
  return process.env.AI_PROVIDER ?? "mock";
}
