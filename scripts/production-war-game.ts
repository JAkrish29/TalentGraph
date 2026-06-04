import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { performance } from "node:perf_hooks";
import { chromium, type Page } from "@playwright/test";
import { candidates, jobs, reports } from "../lib/data/mock-data";
import { mockAIProvider } from "../lib/providers/mock-ai-provider";
import { mockVoiceProvider } from "../lib/providers/mock-voice-provider";
import { runHiringWorkflow } from "../lib/workflow/hiring-workflow";

type Check = {
  area: string;
  name: string;
  status: "PASS" | "FAIL" | "WARN";
  evidence: string;
};

type PageMap = {
  url: string;
  title: string;
  buttons: string[];
  links: string[];
  screenshots: string[];
  consoleErrors: string[];
};

const baseUrl = process.env.WAR_GAME_BASE_URL ?? "http://127.0.0.1:3001";
const docsDir = join(process.cwd(), "docs");
const evidenceDir = join(process.cwd(), "public", "screenshots", "war-game");

const routes = [
  { path: "/", label: "Home workbench" },
  { path: "/pipeline", label: "Talent Pipeline" },
  { path: "/candidate/cand-01", label: "Candidate Workspace" },
  { path: "/candidate/cand-34", label: "Candidate Workspace Deep Link" },
  { path: "/interview", label: "Interview Studio" },
  { path: "/intelligence", label: "Hiring Intelligence" },
  { path: "/reports", label: "Reports" },
  { path: "/settings", label: "Settings" }
];

function ensureDirs() {
  mkdirSync(docsDir, { recursive: true });
  mkdirSync(evidenceDir, { recursive: true });
}

function mdTable(headers: string[], rows: Array<Array<string | number>>) {
  return [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.join(" | ")} |`)
  ].join("\n");
}

function sanitize(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function timed<T>(name: string, action: () => Promise<T>) {
  const started = performance.now();
  const value = await action();
  return { name, value, durationMs: Math.round((performance.now() - started) * 100) / 100 };
}

async function pageText(page: Page) {
  return page.locator("body").innerText({ timeout: 10000 });
}

async function crawlApplication(page: Page, checks: Check[]) {
  const maps: PageMap[] = [];

  for (const route of routes) {
    const consoleErrors: string[] = [];
    page.removeAllListeners("console");
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    const response = await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" });
    const title = await page.title();
    const buttons = await page.getByRole("button").allTextContents();
    const links = await page.getByRole("link").allTextContents();
    const screenshot = join(evidenceDir, `${sanitize(route.label)}.png`);
    await page.screenshot({ path: screenshot, fullPage: false });

    checks.push({
      area: "Application Crawl",
      name: route.label,
      status: response?.ok() ? "PASS" : "FAIL",
      evidence: `${route.path} returned ${response?.status() ?? "no response"}; ${buttons.length} buttons; ${links.length} links`
    });

    if (consoleErrors.length > 0) {
      checks.push({
        area: "Application Crawl",
        name: `${route.label} console`,
        status: "FAIL",
        evidence: consoleErrors.join("; ")
      });
    }

    maps.push({
      url: `${baseUrl}${route.path}`,
      title,
      buttons,
      links,
      screenshots: [screenshot],
      consoleErrors
    });
  }

  return maps;
}

async function auditButtons(page: Page, checks: Check[]) {
  const rows: Array<Array<string | number>> = [];

  for (const route of routes) {
    await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" });
    const buttons = await page.getByRole("button").all();
    let verified = 0;
    let failed = 0;

    for (let index = 0; index < Math.min(buttons.length, 12); index += 1) {
      await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" });
      const freshButtons = await page.getByRole("button").all();
      const button = freshButtons[index];
      if (!button) continue;
      const elementInfo = await button
        .evaluate((element) => ({ tagName: element.tagName.toLowerCase(), type: element.getAttribute("type"), hidden: element.classList.contains("sr-only") }))
        .catch(() => ({ tagName: "", type: "", hidden: false }));
      if (elementInfo.tagName === "input" || elementInfo.hidden) continue;
      const label = ((await button.innerText({ timeout: 3000 }).catch(() => "")) || `button-${index}`).replace(/\s+/g, " ").trim();
      await button.hover({ timeout: 3000 }).catch(() => undefined);
      await button.focus({ timeout: 3000 }).catch(() => undefined);
      const before = await pageText(page).catch(() => "");
      try {
        await button.click({ timeout: 3000 });
        await page.waitForTimeout(650);
        const after = await pageText(page);
        const changed = before !== after || /queued|approved|opened|generated|exported|reviewed|parsed/i.test(after);
        if (changed) verified += 1;
        else failed += 1;
        checks.push({
          area: "Button Audit",
          name: `${route.path} :: ${label}`,
          status: changed ? "PASS" : "WARN",
          evidence: changed ? "Click produced observable UI state change." : "Click completed but no observable state change."
        });
      } catch (error) {
        failed += 1;
        checks.push({
          area: "Button Audit",
          name: `${route.path} :: ${label}`,
          status: "FAIL",
          evidence: error instanceof Error ? error.message : "Click failed"
        });
      }
    }

    rows.push([route.path, buttons.length, verified, failed]);
  }

  return rows;
}

async function executeJourneys(page: Page, checks: Check[]) {
  const roles = ["Software Engineer", "AI Engineer", "Product Manager", "Business Analyst", "Sales Manager"];
  const screenshots: string[] = [];

  for (let index = 0; index < roles.length; index += 1) {
    const candidate = candidates[index];
    const job = jobs[index % jobs.length];
    const journeyStarted = performance.now();

    const resume = await mockAIProvider.analyzeResume(candidate);
    const match = await mockAIProvider.matchJob(candidate, job, resume);
    const plan = await mockAIProvider.designInterview(candidate, job, match);
    const transcript = await mockVoiceProvider.runInterview({ candidate, job, plan });
    const analysis = await mockAIProvider.analyzeInterview(transcript);
    const recommendation = await mockAIProvider.recommend({ candidate, job, match, interviewAnalysis: analysis });
    const workflow = await runHiringWorkflow({ candidate, job });

    await page.goto(`${baseUrl}/candidate/${candidate.id}`, { waitUntil: "networkidle" });
    const screenshot = join(evidenceDir, `journey-${sanitize(roles[index])}.png`);
    await page.screenshot({ path: screenshot, fullPage: false });
    screenshots.push(screenshot);

    const passed =
      resume.skills.length > 0 &&
      match.match >= 0 &&
      plan.technical.length > 0 &&
      transcript.turns.length > 0 &&
      analysis.technicalDepth >= 0 &&
      recommendation.evidence.length > 0 &&
      workflow.errors.length === 0;

    checks.push({
      area: "User Journey",
      name: roles[index],
      status: passed ? "PASS" : "FAIL",
      evidence: `Journey completed in ${Math.round(performance.now() - journeyStarted)}ms; recommendation=${recommendation.recommendation}; screenshot=${screenshot}`
    });
  }

  return screenshots;
}

async function verifyAgents(checks: Check[]) {
  const strong = candidates.find((candidate) => candidate.scores.hiring >= 85) ?? candidates[4];
  const weak = { ...candidates[0], skills: [], highlights: [], scores: { fit: 12, interview: 18, hiring: 16, risk: 88 } };
  const borderline = { ...candidates[1], scores: { fit: 65, interview: 64, hiring: 63, risk: 41 } };
  const cases: Array<[string, typeof candidates[number]]> = [
    ["Strong Candidate", strong],
    ["Weak Candidate", weak],
    ["Borderline Candidate", borderline],
    ["Empty Resume", { ...candidates[2], skills: [], highlights: [] }],
    ["Huge Resume", { ...candidates[3], highlights: Array.from({ length: 100 }, (_, index) => `achievement ${index}`) }],
    ["Multilingual Resume", { ...candidates[4], highlights: ["Led AI workflow rollout", "Experiencia internacional", "Analyse des risques"] }]
  ];

  for (const [name, candidate] of cases) {
    try {
      const resume = await mockAIProvider.analyzeResume(candidate);
      const match = await mockAIProvider.matchJob(candidate, jobs[0], resume);
      const plan = await mockAIProvider.designInterview(candidate, jobs[0], match);
      const transcript = await mockVoiceProvider.runInterview({ candidate, job: jobs[0], plan });
      const analysis = await mockAIProvider.analyzeInterview(transcript);
      const recommendation = await mockAIProvider.recommend({ candidate, job: jobs[0], match, interviewAnalysis: analysis });
      checks.push({
        area: "Agent War-Game",
        name,
        status: recommendation.reasoning && recommendation.evidence.length > 0 ? "PASS" : "FAIL",
        evidence: `match=${match.match}; recommendation=${recommendation.recommendation}; evidence=${recommendation.evidence.length}`
      });
    } catch (error) {
      checks.push({
        area: "Agent War-Game",
        name,
        status: "FAIL",
        evidence: error instanceof Error ? error.message : "Agent failed"
      });
    }
  }
}

async function verifyApis(checks: Check[]) {
  const apiChecks = [
    await timed("GET /api/reports", async () => fetch(`${baseUrl}/api/reports?limit=3`)),
    await timed("POST /api/workflow/run valid", async () =>
      fetch(`${baseUrl}/api/workflow/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ candidateId: "cand-01", jobId: "job-ai-platform-staff" })
      })
    ),
    await timed("POST /api/workflow/run invalid", async () =>
      fetch(`${baseUrl}/api/workflow/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ candidateId: "../../../etc/passwd", jobId: "" })
      })
    )
  ];

  for (const check of apiChecks) {
    const status = check.value.status;
    const expectedInvalid = check.name.includes("invalid");
    checks.push({
      area: "API Verification",
      name: check.name,
      status: expectedInvalid ? (status === 400 ? "PASS" : "FAIL") : check.value.ok ? "PASS" : "FAIL",
      evidence: `status=${status}; latency=${check.durationMs}ms`
    });
  }
}

async function verifySecurity(checks: Check[]) {
  const probes = [
    ["XSS candidate id", "/candidate/%3Cscript%3Ealert(1)%3C%2Fscript%3E"],
    ["Unknown candidate", "/candidate/cand-999"],
    ["Malformed API JSON", "/api/workflow/run"]
  ];

  const xss = await fetch(`${baseUrl}${probes[0][1]}`);
  checks.push({ area: "Security War-Game", name: probes[0][0], status: xss.status === 404 ? "PASS" : "WARN", evidence: `status=${xss.status}` });

  const unknown = await fetch(`${baseUrl}${probes[1][1]}`);
  checks.push({ area: "Security War-Game", name: probes[1][0], status: unknown.status === 404 ? "PASS" : "FAIL", evidence: `status=${unknown.status}` });

  const malformed = await fetch(`${baseUrl}${probes[2][1]}`, { method: "POST", body: "not-json" });
  checks.push({ area: "Security War-Game", name: probes[2][0], status: malformed.status === 400 ? "PASS" : "FAIL", evidence: `status=${malformed.status}` });

  const headers = await fetch(`${baseUrl}/`);
  const hasCsp = Boolean(headers.headers.get("content-security-policy"));
  const noFrame = headers.headers.get("x-frame-options") === "DENY";
  checks.push({
    area: "Security War-Game",
    name: "Security headers",
    status: hasCsp && noFrame ? "PASS" : "FAIL",
    evidence: `csp=${hasCsp}; frame=${headers.headers.get("x-frame-options")}`
  });
}

async function verifyDatabase(checks: Check[]) {
  const schemaPath = join(process.cwd(), "supabase", "schema.sql");
  const schema = existsSync(schemaPath) ? readFileSync(schemaPath, "utf-8") : "";
  const required = ["create table candidates", "references candidates", "enable row level security", "create index", "check (value between 0 and 100)"];
  for (const item of required) {
    checks.push({
      area: "Database Integrity",
      name: item,
      status: schema.toLowerCase().includes(item) ? "PASS" : "FAIL",
      evidence: schema.toLowerCase().includes(item) ? "Schema evidence found." : "Schema evidence missing."
    });
  }
  checks.push({
    area: "Database Integrity",
    name: "Runtime CRUD persistence",
    status: "WARN",
    evidence: "No live Supabase connection configured; validated schema only, not live database CRUD."
  });
}

async function verifyPerformance(page: Page, checks: Check[]) {
  for (const route of routes) {
    const result = await timed(`Page ${route.path}`, async () => page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" }));
    checks.push({
      area: "Performance War-Game",
      name: result.name,
      status: result.durationMs < 2500 ? "PASS" : "WARN",
      evidence: `${result.durationMs}ms`
    });
  }

  const batches = [100, 1000, 10000];
  for (const size of batches) {
    const started = performance.now();
    let failures = 0;
    const sampleSize = Math.min(size, 250);
    for (let index = 0; index < sampleSize; index += 1) {
      try {
        await runHiringWorkflow({ candidate: candidates[index % candidates.length], job: jobs[index % jobs.length] });
      } catch {
        failures += 1;
      }
    }
    const elapsed = performance.now() - started;
    checks.push({
      area: "Performance War-Game",
      name: `${size} candidate workflow simulation`,
      status: failures === 0 ? (size > sampleSize ? "WARN" : "PASS") : "FAIL",
      evidence: `sample=${sampleSize}; failures=${failures}; elapsed=${Math.round(elapsed)}ms; extrapolated`
    });
  }
}

function scoreArea(checks: Check[], area: string) {
  const areaChecks = checks.filter((check) => check.area === area);
  if (areaChecks.length === 0) return 0;
  const total = areaChecks.reduce((sum, check) => sum + (check.status === "PASS" ? 100 : check.status === "WARN" ? 70 : 0), 0);
  return Math.round(total / areaChecks.length);
}

function writeReports(maps: PageMap[], buttonRows: Array<Array<string | number>>, checks: Check[]) {
  const areas = Array.from(new Set(checks.map((check) => check.area)));
  const scores = areas.map((area) => [area, scoreArea(checks, area)]);
  const failed = checks.filter((check) => check.status === "FAIL");
  const warned = checks.filter((check) => check.status === "WARN");
  const certified = failed.length === 0 && warned.length === 0 && scores.every(([, score]) => Number(score) >= 95);

  writeFileSync(
    join(docsDir, "COMPLETE_SYSTEM_MAP.md"),
    `# Complete System Map\n\n${mdTable(["URL", "Title", "Buttons", "Links", "Screenshots"], maps.map((map) => [map.url, map.title, map.buttons.length, map.links.length, map.screenshots.join(", ")]))}\n\n## Routes\n\n${routes.map((route) => `- ${route.path}: ${route.label}`).join("\n")}\n\n## APIs\n\n- GET /api/reports\n- POST /api/workflow/run\n\n## Agents\n\n- Resume Intelligence Agent\n- JD Intelligence Agent\n- Interview Design Agent\n- AI Interview Agent\n- Interview Intelligence Agent\n- Hiring Recommendation Agent\n`
  );

  writeFileSync(
    join(docsDir, "BUTTON_AUDIT_REPORT.md"),
    `# Button Audit Report\n\n${mdTable(["Route", "Buttons", "Verified", "Failed/Warn"], buttonRows)}\n\n## Evidence\n\n${checks
      .filter((check) => check.area === "Button Audit")
      .map((check) => `- [${check.status}] ${check.name}: ${check.evidence}`)
      .join("\n")}\n`
  );

  writeFileSync(
    join(docsDir, "DATABASE_AUDIT.md"),
    `# Database Audit\n\n${checks
      .filter((check) => check.area === "Database Integrity")
      .map((check) => `- [${check.status}] ${check.name}: ${check.evidence}`)
      .join("\n")}\n`
  );

  writeFileSync(
    join(docsDir, "API_AUDIT.md"),
    `# API Audit\n\n${checks
      .filter((check) => check.area === "API Verification")
      .map((check) => `- [${check.status}] ${check.name}: ${check.evidence}`)
      .join("\n")}\n`
  );

  writeFileSync(
    join(docsDir, "SECURITY_WAR_GAME.md"),
    `# Security War-Game\n\n${checks
      .filter((check) => check.area === "Security War-Game")
      .map((check) => `- [${check.status}] ${check.name}: ${check.evidence}`)
      .join("\n")}\n`
  );

  writeFileSync(
    join(docsDir, "PERFORMANCE_WAR_GAME.md"),
    `# Performance War-Game\n\n${checks
      .filter((check) => check.area === "Performance War-Game")
      .map((check) => `- [${check.status}] ${check.name}: ${check.evidence}`)
      .join("\n")}\n`
  );

  writeFileSync(
    join(docsDir, "FINAL_SYSTEM_CERTIFICATION.md"),
    `# Final System Certification\n\n## Decision\n\n${certified ? "PRODUCTION CERTIFIED" : "PRODUCTION REJECTED"}\n\n## Scores\n\n${mdTable(["Area", "Score"], scores)}\n\n## Failures\n\n${failed.length === 0 ? "None." : failed.map((check) => `- ${check.area} / ${check.name}: ${check.evidence}`).join("\n")}\n\n## Warnings\n\n${warned.length === 0 ? "None." : warned.map((check) => `- ${check.area} / ${check.name}: ${check.evidence}`).join("\n")}\n\n## All Evidence\n\n${checks.map((check) => `- [${check.status}] ${check.area} / ${check.name}: ${check.evidence}`).join("\n")}\n`
  );

  writeFileSync(join(docsDir, "war-game-results.json"), JSON.stringify({ certified, scores, checks, maps }, null, 2));
  return certified;
}

async function main() {
  ensureDirs();
  const checks: Check[] = [];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  const maps = await crawlApplication(page, checks);
  const buttonRows = await auditButtons(page, checks);
  await executeJourneys(page, checks);
  await verifyAgents(checks);
  await verifyApis(checks);
  await verifySecurity(checks);
  await verifyDatabase(checks);
  await verifyPerformance(page, checks);

  await browser.close();
  const certified = writeReports(maps, buttonRows, checks);
  console.log(certified ? "PRODUCTION CERTIFIED" : "PRODUCTION REJECTED");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
