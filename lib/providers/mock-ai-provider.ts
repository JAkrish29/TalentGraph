import { average, clampScore } from "@/lib/utils";
import type { AIProvider } from "@/lib/providers/ai-provider";

export const mockAIProvider: AIProvider = {
  async analyzeResume(candidate) {
    return {
      education: ["B.S. Computer Science", "Advanced AI systems coursework"],
      experience: [
        `${candidate.title} with enterprise product delivery experience`,
        "Led cross-functional AI workflow launches with measurable operational impact"
      ],
      projects: ["Agent trace explorer", "Recruiter decision support cockpit", "Voice interview simulator"],
      certifications: ["Responsible AI Foundations", "Cloud Architecture Professional"],
      skills: candidate.skills,
      achievements: candidate.highlights,
      confidence: clampScore(candidate.scores.fit + 4)
    };
  },

  async matchJob(candidate, job, resume) {
    const covered = job.requiredSkills.filter((skill) =>
      resume.skills.some((candidateSkill) => candidateSkill.toLowerCase().includes(skill.toLowerCase().split(" ")[0]))
    );
    const coverage = covered.length / job.requiredSkills.length;
    const match = clampScore(candidate.scores.fit * 0.7 + coverage * 30);
    return {
      match,
      skillCoverage: clampScore(coverage * 100),
      missingSkills: job.requiredSkills.filter((skill) => !covered.includes(skill)),
      riskFactors: candidate.risks,
      semanticSimilarity: clampScore(match - 3 + candidate.skills.length)
    };
  },

  async designInterview(candidate, job, match) {
    return {
      technical: [
        `Design an evaluation workflow for ${job.title}.`,
        "Explain how you would recover from a failed agent node.",
        "How would you measure hallucination risk in recruiter-facing output?"
      ],
      behavioral: [
        "Describe a time you influenced a hiring or product decision with incomplete data.",
        "Tell me about a disagreement with a stakeholder and how you resolved it."
      ],
      leadership: [
        "How would you set standards for responsible AI in a recruiting workflow?",
        `What would you prioritize in your first 90 days if joining as ${job.level}?`
      ],
      followUps: match.missingSkills.map((skill) => `Probe depth on ${skill} because coverage is incomplete.`),
      criteria: ["Evidence quality", "Systems judgment", "Communication clarity", "Risk awareness", "Role fit"]
    };
  },

  async analyzeInterview(transcript) {
    const responseSeconds = transcript.turns
      .filter((turn) => turn.speaker === "candidate")
      .map((turn) => turn.seconds);
    const depth = clampScore(average(responseSeconds) + 28);
    return {
      communication: clampScore(transcript.confidence + 4),
      confidence: clampScore(transcript.confidence),
      technicalDepth: depth,
      leadership: clampScore(depth - 5),
      problemSolving: clampScore(depth + 3),
      behavioralSignals: ["Structured answers", "Evidence-backed tradeoffs", "Healthy risk framing"],
      strengths: ["Clear operating cadence", "Strong instrumentation mindset", "Pragmatic AI workflow design"],
      weaknesses: transcript.confidence < 80 ? ["Could be more decisive under ambiguity"] : ["May need deeper compliance probing"]
    };
  },

  async recommend({ candidate, match, interviewAnalysis }) {
    const hiringScore = average([
      match.match,
      interviewAnalysis.communication,
      interviewAnalysis.technicalDepth,
      interviewAnalysis.problemSolving,
      candidate.scores.hiring
    ]);
    const recommendation =
      hiringScore >= 86 ? "Strong Hire" : hiringScore >= 76 ? "Hire" : hiringScore >= 64 ? "Maybe" : "Reject";

    return {
      recommendation,
      confidence: clampScore(hiringScore),
      reasoning: `${candidate.name} shows ${Math.round(hiringScore)}% aggregate fit with strong evidence across resume, job match, and interview signals.`,
      evidence: [
        `${match.skillCoverage}% required-skill coverage`,
        `${interviewAnalysis.technicalDepth}% technical depth score`,
        ...interviewAnalysis.strengths.slice(0, 2)
      ],
      risks: match.riskFactors,
      nextSteps:
        recommendation === "Strong Hire" || recommendation === "Hire"
          ? ["Schedule hiring manager review", "Run reference calibration", "Prepare compensation band"]
          : ["Request targeted follow-up interview", "Review missing skill evidence"]
    };
  }
};
