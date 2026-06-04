export type HiringStage =
  | "Applied"
  | "Screen"
  | "Interview"
  | "Panel"
  | "Offer"
  | "Hired"
  | "Rejected";

export type Recommendation = "Strong Hire" | "Hire" | "Maybe" | "Reject";

export type Candidate = {
  id: string;
  name: string;
  email: string;
  location: string;
  title: string;
  stage: HiringStage;
  avatarHue: string;
  skills: string[];
  highlights: string[];
  risks: string[];
  scores: {
    fit: number;
    interview: number;
    hiring: number;
    risk: number;
  };
  timeline: Array<{ label: string; date: string; status: "done" | "active" | "pending" }>;
};

export type JobDescription = {
  id: string;
  title: string;
  department: string;
  level: string;
  location: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  description: string;
};

export type TranscriptTurn = {
  speaker: "agent" | "candidate";
  text: string;
  seconds: number;
};

export type InterviewTranscript = {
  id: string;
  candidateId: string;
  jobId: string;
  turns: TranscriptTurn[];
  speakingPace: number;
  confidence: number;
};

export type ResumeAnalysis = {
  education: string[];
  experience: string[];
  projects: string[];
  certifications: string[];
  skills: string[];
  achievements: string[];
  confidence: number;
};

export type JDMatch = {
  match: number;
  skillCoverage: number;
  missingSkills: string[];
  riskFactors: string[];
  semanticSimilarity: number;
};

export type InterviewPlan = {
  technical: string[];
  behavioral: string[];
  leadership: string[];
  followUps: string[];
  criteria: string[];
};

export type InterviewAnalysis = {
  communication: number;
  confidence: number;
  technicalDepth: number;
  leadership: number;
  problemSolving: number;
  behavioralSignals: string[];
  strengths: string[];
  weaknesses: string[];
};

export type HiringRecommendation = {
  recommendation: Recommendation;
  confidence: number;
  reasoning: string;
  evidence: string[];
  risks: string[];
  nextSteps: string[];
};

export type WorkflowTrace = {
  agent: string;
  status: "started" | "retrying" | "succeeded" | "failed";
  message: string;
  timestamp: string;
  attempt?: number;
};

export type HiringWorkflowState = {
  candidate: Candidate;
  job: JobDescription;
  transcript?: InterviewTranscript;
  resumeAnalysis?: ResumeAnalysis;
  jdMatch?: JDMatch;
  interviewPlan?: InterviewPlan;
  interviewAnalysis?: InterviewAnalysis;
  recommendation?: HiringRecommendation;
  trace: WorkflowTrace[];
  errors: string[];
};
