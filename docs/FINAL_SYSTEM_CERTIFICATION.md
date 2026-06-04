# Final System Certification

## Decision

PRODUCTION REJECTED

## Scores

| Area | Score |
| --- | --- |
| Application Crawl | 100 |
| Button Audit | 100 |
| User Journey | 100 |
| Agent War-Game | 100 |
| API Verification | 100 |
| Security War-Game | 100 |
| Database Integrity | 95 |
| Performance War-Game | 95 |

## Failures

None.

## Warnings

- Database Integrity / Runtime CRUD persistence: No live Supabase connection configured; validated schema only, not live database CRUD.
- Performance War-Game / 1000 candidate workflow simulation: sample=250; failures=0; elapsed=48ms; extrapolated
- Performance War-Game / 10000 candidate workflow simulation: sample=250; failures=0; elapsed=37ms; extrapolated

## All Evidence

- [PASS] Application Crawl / Home workbench: / returned 200; 3 buttons; 20 links
- [PASS] Application Crawl / Talent Pipeline: /pipeline returned 200; 1 buttons; 52 links
- [PASS] Application Crawl / Candidate Workspace: /candidate/cand-01 returned 200; 4 buttons; 7 links
- [PASS] Application Crawl / Candidate Workspace Deep Link: /candidate/cand-34 returned 200; 4 buttons; 7 links
- [PASS] Application Crawl / Interview Studio: /interview returned 200; 2 buttons; 7 links
- [PASS] Application Crawl / Hiring Intelligence: /intelligence returned 200; 1 buttons; 7 links
- [PASS] Application Crawl / Reports: /reports returned 200; 13 buttons; 7 links
- [PASS] Application Crawl / Settings: /settings returned 200; 5 buttons; 7 links
- [PASS] Button Audit / / :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / / :: Select PDF or DOCX resume Mock parser simulates upload, progress, and structured extraction.: Click produced observable UI state change.
- [PASS] Button Audit / /pipeline :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-01 :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-01 :: Request follow-up: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-01 :: Approve review: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-01 :: Resume packet.pdf: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-34 :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-34 :: Request follow-up: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-34 :: Approve review: Click produced observable UI state change.
- [PASS] Button Audit / /candidate/cand-34 :: Resume packet.pdf: Click produced observable UI state change.
- [PASS] Button Audit / /interview :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /interview :: Generate follow-up question: Click produced observable UI state change.
- [PASS] Button Audit / /intelligence :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /reports :: Export: Click produced observable UI state change.
- [PASS] Button Audit / /settings :: Command Ctrl K: Click produced observable UI state change.
- [PASS] Button Audit / /settings :: Review: Click produced observable UI state change.
- [PASS] Button Audit / /settings :: Review: Click produced observable UI state change.
- [PASS] Button Audit / /settings :: Review: Click produced observable UI state change.
- [PASS] Button Audit / /settings :: Review: Click produced observable UI state change.
- [PASS] User Journey / Software Engineer: Journey completed in 776ms; recommendation=Maybe; screenshot=C:\Users\Jyothir Aditya\Desktop\DEV\Bolna Projects\public\screenshots\war-game\journey-software-engineer.png
- [PASS] User Journey / AI Engineer: Journey completed in 847ms; recommendation=Maybe; screenshot=C:\Users\Jyothir Aditya\Desktop\DEV\Bolna Projects\public\screenshots\war-game\journey-ai-engineer.png
- [PASS] User Journey / Product Manager: Journey completed in 770ms; recommendation=Hire; screenshot=C:\Users\Jyothir Aditya\Desktop\DEV\Bolna Projects\public\screenshots\war-game\journey-product-manager.png
- [PASS] User Journey / Business Analyst: Journey completed in 833ms; recommendation=Hire; screenshot=C:\Users\Jyothir Aditya\Desktop\DEV\Bolna Projects\public\screenshots\war-game\journey-business-analyst.png
- [PASS] User Journey / Sales Manager: Journey completed in 779ms; recommendation=Hire; screenshot=C:\Users\Jyothir Aditya\Desktop\DEV\Bolna Projects\public\screenshots\war-game\journey-sales-manager.png
- [PASS] Agent War-Game / Strong Candidate: match=75; recommendation=Hire; evidence=4
- [PASS] Agent War-Game / Weak Candidate: match=8; recommendation=Reject; evidence=4
- [PASS] Agent War-Game / Borderline Candidate: match=64; recommendation=Maybe; evidence=4
- [PASS] Agent War-Game / Empty Resume: match=53; recommendation=Maybe; evidence=4
- [PASS] Agent War-Game / Huge Resume: match=76; recommendation=Hire; evidence=4
- [PASS] Agent War-Game / Multilingual Resume: match=75; recommendation=Hire; evidence=4
- [PASS] API Verification / GET /api/reports: status=200; latency=76.16ms
- [PASS] API Verification / POST /api/workflow/run valid: status=200; latency=44.99ms
- [PASS] API Verification / POST /api/workflow/run invalid: status=400; latency=17.2ms
- [PASS] Security War-Game / XSS candidate id: status=404
- [PASS] Security War-Game / Unknown candidate: status=404
- [PASS] Security War-Game / Malformed API JSON: status=400
- [PASS] Security War-Game / Security headers: csp=true; frame=DENY
- [PASS] Database Integrity / create table candidates: Schema evidence found.
- [PASS] Database Integrity / references candidates: Schema evidence found.
- [PASS] Database Integrity / enable row level security: Schema evidence found.
- [PASS] Database Integrity / create index: Schema evidence found.
- [PASS] Database Integrity / check (value between 0 and 100): Schema evidence found.
- [WARN] Database Integrity / Runtime CRUD persistence: No live Supabase connection configured; validated schema only, not live database CRUD.
- [PASS] Performance War-Game / Page /: 888.95ms
- [PASS] Performance War-Game / Page /pipeline: 756.13ms
- [PASS] Performance War-Game / Page /candidate/cand-01: 712.1ms
- [PASS] Performance War-Game / Page /candidate/cand-34: 812.61ms
- [PASS] Performance War-Game / Page /interview: 705.79ms
- [PASS] Performance War-Game / Page /intelligence: 917.25ms
- [PASS] Performance War-Game / Page /reports: 707.02ms
- [PASS] Performance War-Game / Page /settings: 709.91ms
- [PASS] Performance War-Game / 100 candidate workflow simulation: sample=100; failures=0; elapsed=55ms; extrapolated
- [WARN] Performance War-Game / 1000 candidate workflow simulation: sample=250; failures=0; elapsed=48ms; extrapolated
- [WARN] Performance War-Game / 10000 candidate workflow simulation: sample=250; failures=0; elapsed=37ms; extrapolated
