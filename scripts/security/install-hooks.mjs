// Runs on `pnpm install` (package.json "prepare"): points git at .githooks so the
// pre-push malware scan rejects infected pushes. Safe to run repeatedly.
import { execSync } from "node:child_process";
import { chmodSync, existsSync } from "node:fs";

try {
  execSync("git rev-parse --is-inside-work-tree", { stdio: "ignore" });
  execSync("git config core.hooksPath .githooks");
  if (existsSync(".githooks/pre-push")) chmodSync(".githooks/pre-push", 0o755);
  console.log("[security] git pre-push malware scan enabled");
} catch {
  // Not a git checkout (e.g. CI tarball) - nothing to install.
}
