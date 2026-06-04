import type { VoiceProvider } from "@/lib/providers/voice-provider";

export const mockVoiceProvider: VoiceProvider = {
  async runInterview({ candidate, job, plan }) {
    const firstQuestion = plan.technical[0] ?? `Why are you a fit for ${job.title}?`;
    return {
      id: `voice-${candidate.id}-${Date.now()}`,
      candidateId: candidate.id,
      jobId: job.id,
      speakingPace: 136,
      confidence: candidate.scores.interview,
      turns: [
        { speaker: "agent", text: firstQuestion, seconds: 7 },
        {
          speaker: "candidate",
          text: `I would start by defining the workflow state, evaluator criteria, fallback paths, and recruiter review checkpoints for ${job.title}.`,
          seconds: 55
        },
        { speaker: "agent", text: plan.behavioral[0] ?? "Tell me about a relevant decision.", seconds: 6 },
        {
          speaker: "candidate",
          text: "I prefer evidence-first decisions, with clear escalation when confidence drops or human judgment should take priority.",
          seconds: 43
        }
      ]
    };
  }
};
