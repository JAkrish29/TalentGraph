# Deployment Architecture

## Local
- Next.js dev server on port 3000
- Mock providers
- Static mock JSON
- No API keys required

## Preview
- Vercel deployment
- Supabase preview project
- `AI_PROVIDER=mock`
- Playwright smoke tests

## Production
- Vercel app with edge-compatible routes where possible
- Supabase Postgres with row-level security
- Supabase Storage for resumes and reports
- Provider keys stored in environment variables
- CI runs lint, unit tests, workflow tests, and e2e smoke tests

## Environment Variables
- `AI_PROVIDER=mock|openai|anthropic`
- `VOICE_PROVIDER=mock|deepgram|assemblyai`
- `NEXT_PUBLIC_APP_MODE=mock|production`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
