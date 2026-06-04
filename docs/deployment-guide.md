# Deployment Guide

## Local Setup
1. Install dependencies with `npm install`.
2. Generate mock data with `npm run mock:generate`.
3. Start the app with `npm run dev`.
4. Open `http://localhost:3000`.

## Test
Run `npm run test` for unit and workflow tests.

Run `npm run test:e2e` for browser tests.

## Supabase
Apply `supabase/schema.sql` to a Supabase Postgres project. Create private buckets for resumes and reports.

## Docker
Build with `docker build -t hiremind-ai .`.

Run with `docker run -p 3000:3000 -e AI_PROVIDER=mock hiremind-ai`.
