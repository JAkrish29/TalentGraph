# System Architecture

```mermaid
flowchart LR
  UI["Next.js App Router UI"] --> API["Next.js API Routes"]
  API --> Workflow["LangGraph-style Workflow"]
  Workflow --> AI["AI Provider Layer"]
  Workflow --> Voice["Voice Provider Layer"]
  API --> DB["Supabase Postgres"]
  API --> Storage["Supabase Storage"]
  AI --> MockAI["Mock Provider"]
  AI --> OpenAI["OpenAI Provider"]
  AI --> Anthropic["Anthropic Provider"]
  Voice --> MockVoice["Mock Voice"]
  Voice --> Deepgram["Deepgram"]
  Voice --> Assembly["AssemblyAI"]
```
