# HireMind AI Product Requirements

## Vision
HireMind AI is a recruitment intelligence operating system that converts resumes, job descriptions, interviews, transcripts, and recruiter judgment into traceable hiring recommendations.

Tagline: "From Resume to Hiring Decision - Powered by AI Agents"

## Personas
- Executive talent leader: monitors funnel health, risk, quality, and forecasted capacity.
- Recruiter: triages candidates, runs interviews, reviews evidence, and produces reports.
- Hiring manager: compares candidate fit, evaluates interview evidence, and approves next steps.
- Compliance reviewer: inspects audit logs, score provenance, and human overrides.

## Core Jobs
- Parse candidate materials into structured intelligence.
- Match candidates to role requirements with clear evidence.
- Generate interview plans and run mock voice interviews.
- Analyze transcripts for technical, behavioral, and communication signals.
- Produce recommendation reports with human-in-the-loop review.

## Requirements
- Run fully in mock mode without API keys.
- Support AI and voice provider switching through environment variables.
- Persist typed candidate, job, interview, transcript, score, report, agent run, and audit records.
- Trace every recommendation to evidence, agent output, and recruiter action.
- Provide premium dark-first UI with operating-system style navigation.

## Non-Goals For Initial Release
- Live third-party ATS sync.
- Real-time phone calls.
- Production Supabase deployment with live credentials.
- Automated legally binding hiring decisions.

## Success Metrics
- Recruiter can complete resume-to-recommendation workflow in under five minutes.
- At least 50 mock candidates, 10 jobs, and 50 transcripts are available.
- Unit, workflow, mock-agent, and e2e tests cover core behavior.
- Provider interfaces are stable enough to add OpenAI, Anthropic, Deepgram, or AssemblyAI.
