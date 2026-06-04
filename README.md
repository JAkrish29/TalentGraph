# HireMind AI

From Resume to Hiring Decision - Powered by AI Agents.

HireMind AI is a dark-first recruitment intelligence operating system with mock AI and voice providers enabled by default. It includes a premium recruiter UI, typed mock data, agent workflow tracing, Supabase schema, docs, tests, Docker, and CI.

## Quick Start

```bash
npm install
npm run mock:generate
npm run dev
```

Open `http://localhost:3000`.

## Environment

```bash
AI_PROVIDER=mock
VOICE_PROVIDER=mock
NEXT_PUBLIC_APP_MODE=mock
```

Future provider values are `openai`, `anthropic`, `deepgram`, and `assemblyai`.

## Test

```bash
npm run test
npm run test:e2e
```

## Build

```bash
npm run build
```

## Key Folders

- `app`: Next.js routes and API handlers
- `components`: premium operating-system UI
- `lib/providers`: AI and voice provider abstractions
- `lib/workflow`: LangGraph-style hiring workflow
- `lib/data`: typed mock data powering the app
- `mock`: generated mock resumes, jobs, transcripts, scores, and reports
- `docs`: PRD, UX, architecture, workflow, and deployment docs
- `supabase`: database schema

## API

- `POST /api/workflow/run`: runs the full mock hiring workflow
- `GET /api/reports`: returns synthetic recruiter reports
