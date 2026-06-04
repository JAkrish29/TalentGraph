# Agent Architecture

## Agents
- Resume Intelligence Agent extracts structured profile data.
- JD Intelligence Agent compares resume and job requirements.
- Interview Design Agent creates question plans and evaluation rubrics.
- AI Interview Agent runs mock voice interview sessions.
- Interview Intelligence Agent scores transcript signals.
- Hiring Recommendation Agent produces recommendation, reasoning, and evidence.

## Provider Strategy
`AI_PROVIDER=mock` is the default. OpenAI and Anthropic providers implement the same interface and can be enabled after keys are supplied.

`VOICE_PROVIDER=mock` is the default. AssemblyAI and Deepgram adapters are placeholders behind the same voice interface.

## Human-In-The-Loop
All recommendations include evidence, risks, and confidence. Recruiters approve, override, or request reruns. Overrides write audit events.
