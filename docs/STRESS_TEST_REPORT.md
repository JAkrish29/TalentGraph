# Stress Test Report

Date: 2026-06-03T14:35:42.997Z

## Scope

Generated and tested:
- 100 resumes
- 20 job descriptions
- 500 interview responses

Production target under review:
- 10,000 candidates
- 1,000 concurrent recruiters

Harness entry point: `npm run stress:test`

Live UI/API target used when available: `http://127.0.0.1:3001`

## Results

| Test | Ops | Failures | Reliability | p50 | p95 | p99 | Max | Ops/sec |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Resume parsing tests | 100 | 0 | 100% | 0ms | 0.04ms | 0.92ms | 0.92ms | 45179.36 |
| JD matching tests | 2000 | 0 | 100% | 0.01ms | 0.03ms | 0.07ms | 2.31ms | 55168.3 |
| Interview generation tests | 100 | 0 | 100% | 0.01ms | 0.02ms | 0.25ms | 0.25ms | 85594.45 |
| Interview response analysis tests | 500 | 0 | 100% | 0ms | 0.01ms | 0.03ms | 0.36ms | 187546.89 |
| Recommendation tests | 100 | 0 | 100% | 0.01ms | 0.03ms | 0.43ms | 0.43ms | 74996.25 |
| Mock voice interview tests | 100 | 0 | 100% | 0.07ms | 0.26ms | 1.57ms | 1.57ms | 49470.66 |
| Complete workflow tests | 100 | 0 | 100% | 1.32ms | 2.24ms | 22.07ms | 22.07ms | 3699.26 |
| UI page responsiveness | 7 | 0 | 100% | 1110.89ms | 1631.54ms | 1631.54ms | 1631.54ms | 3.99 |
| API recruiter concurrency probe | 100 | 0 | 100% | 246.59ms | 319.2ms | 586.33ms | 586.33ms | 87.32 |

## Memory

| Point | RSS | Heap Used | Heap Total |
|---|---:|---:|---:|
| start | 68.3 MB | 9.68 MB | 17.32 MB |
| after data generation | 69.42 MB | 10.92 MB | 17.73 MB |
| after resume parsing | 69.73 MB | 11.16 MB | 17.73 MB |
| after JD matching | 74.28 MB | 13.23 MB | 18.57 MB |
| after interview generation | 74.5 MB | 10.07 MB | 19.57 MB |
| after interview analysis | 74.53 MB | 11.3 MB | 19.57 MB |
| after recommendations | 74.6 MB | 11.62 MB | 19.57 MB |
| after workflows | 75.21 MB | 10.31 MB | 19.57 MB |
| after UI/API probes | 90.5 MB | 15.56 MB | 31.57 MB |

## Findings

### Bottlenecks

- The current mock workflow is CPU-light and memory-light, but it runs inside the Next.js request process. At 1,000 concurrent recruiters, full workflows should move to a background queue or worker pool.
- The intelligence page ships a heavy charting client bundle. This is acceptable for a demo but should be dynamically loaded or simplified for frequent recruiter navigation.
- The pipeline currently renders from in-memory arrays and does not model pagination, filtering, or virtualized lists. A 10,000-candidate pipeline needs server-side pagination and indexed query paths.
- Workflow execution is sequential per candidate. Batch processing 10,000 candidates should use queue partitioning, concurrency limits, and provider rate-limit controls.

### Memory Issues

- Local stress data generation for 100 candidates/500 responses stayed within the measured heap budget shown above.
- Scaling the same in-memory approach to 10,000 candidates would increase object retention and JSON serialization pressure. The app should stream or page data rather than import large candidate arrays into the server bundle.
- Report generation and transcript storage should avoid full in-memory document assembly for large batches.

### Scalability Concerns

- The app is not production-scale ready for 1,000 concurrent recruiters as a single in-process Next.js mock server.
- API-level concurrency probe used 100 local requests, not 1,000 real browser sessions. It validates route behavior, not full infrastructure capacity.
- There is no durable queue, no cache layer, no Supabase repository integration, and no distributed tracing backend yet.
- Real AI providers will introduce latency, rate limits, failures, cost controls, and structured-output validation needs that the mock provider cannot fully simulate.

### Optimization Recommendations

1. Add a repository layer backed by Supabase with keyset pagination for candidates, reports, interviews, and agent runs.
2. Move workflow execution into a durable queue such as Inngest, Trigger.dev, BullMQ, or a Supabase-backed worker table.
3. Add provider-level timeouts, circuit breakers, rate-limit backoff, idempotency keys, and result caching.
4. Replace global in-memory mock imports with paginated data services for large datasets.
5. Dynamically import chart components and precompute hiring intelligence aggregates.
6. Add OpenTelemetry traces for every agent node, API request, report export, and human override.
7. Run cloud load tests with k6/Artillery against a preview deployment using 1,000 virtual users and realistic think time.
8. Add virtualization for candidate lists and transcript-heavy views.
9. Store large transcripts/resumes in object storage with metadata rows in Postgres.
10. Add database load tests for 10,000 candidates, 500,000 transcript turns, and 100,000 agent runs.

## Readiness Assessment

- Mock provider correctness: strong for deterministic local validation.
- Workflow reliability: strong in local mock mode based on current failure rate.
- UI responsiveness: acceptable for current page set; needs bundle optimization for analytics-heavy use.
- 10,000-candidate readiness: partially ready at architecture-demo level, not ready without pagination, persistence, and worker processing.
- 1,000-concurrent-recruiter readiness: not proven locally; requires cloud load testing, horizontal scaling, queue isolation, and database tuning.

Estimated local complete-workflow throughput suggests 10,000 mock workflows would take roughly 0.05 minutes on this machine if throughput stayed linear. Real AI providers will be materially slower and rate-limited.

## Generated Artifacts

- `mock/stress/resumes.json`
- `mock/stress/job-descriptions.json`
- `mock/stress/interview-responses.json`
- `mock/stress/candidates.json`
- `docs/stress-results.json`
