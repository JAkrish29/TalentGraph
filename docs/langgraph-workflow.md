# LangGraph Workflow

```mermaid
flowchart TD
  A["Start: candidate + job"] --> B["Resume Intelligence Agent"]
  B --> C["JD Intelligence Agent"]
  C --> D["Interview Design Agent"]
  D --> E["AI Interview Agent"]
  E --> F["Interview Intelligence Agent"]
  F --> G["Hiring Recommendation Agent"]
  G --> H["Human Review"]
  B -. retry .-> B
  C -. recover .-> D
  E -. transcript fallback .-> F
```

## State Shape
- candidate
- job
- resumeAnalysis
- jdMatch
- interviewPlan
- interviewSession
- interviewAnalysis
- recommendation
- trace
- errors

## Robustness
- Each node writes trace events.
- Node failures are captured in state errors.
- Retryable agents can run again with preserved inputs.
- Recommendation is blocked when critical evidence is missing.
