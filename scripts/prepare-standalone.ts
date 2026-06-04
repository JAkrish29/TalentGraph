import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const standaloneDir = join(root, ".next", "standalone");
const standaloneNextDir = join(standaloneDir, ".next");

if (!existsSync(standaloneDir)) {
  console.warn("Standalone output not found; skipping asset sync.");
  process.exit(0);
}

mkdirSync(standaloneNextDir, { recursive: true });

const staticSource = join(root, ".next", "static");
const staticTarget = join(standaloneNextDir, "static");
if (existsSync(staticSource)) {
  cpSync(staticSource, staticTarget, { recursive: true });
}

const publicSource = join(root, "public");
const publicTarget = join(standaloneDir, "public");
if (existsSync(publicSource)) {
  cpSync(publicSource, publicTarget, { recursive: true });
}

console.log("Standalone static assets prepared.");
