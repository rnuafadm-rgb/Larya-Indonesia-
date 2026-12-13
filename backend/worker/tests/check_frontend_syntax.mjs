import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const htmlPath = path.join(repositoryRoot, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const inlineScripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map(match => match[1].trim())
  .filter(Boolean);

if (inlineScripts.length === 0) {
  throw new Error("No inline JavaScript was found in index.html.");
}

const tempPath = path.join(os.tmpdir(), `larya-inline-${process.pid}.js`);
try {
  fs.writeFileSync(tempPath, inlineScripts.join("\n;\n"), "utf8");
  const result = spawnSync(process.execPath, ["--check", tempPath], { encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || "JavaScript syntax check failed.\\n");
    process.exit(result.status || 1);
  }
  console.log(`Frontend syntax passed (${inlineScripts.length} inline script block(s)).`);
} finally {
  try { fs.unlinkSync(tempPath); } catch {}
}
