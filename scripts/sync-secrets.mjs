// Runs at the end of the Cloudflare build (Workers Builds).
// Copies the secrets entered under Settings > Builds > "Variables and secrets"
// into the Worker's *runtime* secrets, so the live site can read them.
// Values are passed to wrangler on stdin and are never printed.
import { spawnSync } from "node:child_process";

const NAMES = ["DATABASE_URL", "AUTH_SECRET", "MOVE_LINK_KEY"];

if (!process.env.WORKERS_CI) {
  console.log("[sync-secrets] not running on Cloudflare Workers Builds - skipped");
  process.exit(0);
}

const payload = {};
for (const name of NAMES) {
  const v = process.env[name];
  if (v && v.trim()) payload[name] = v.trim();
}
const found = Object.keys(payload);
console.log(`[sync-secrets] found in build settings: ${found.join(", ") || "(none)"}`);
const missing = NAMES.filter((n) => !found.includes(n));
if (missing.length) console.log(`[sync-secrets] not found: ${missing.join(", ")}`);
if (!found.length) process.exit(0);

const r = spawnSync("npx", ["wrangler", "secret", "bulk"], {
  input: JSON.stringify(payload),
  stdio: ["pipe", "inherit", "inherit"],
});
if (r.status === 0) console.log(`[sync-secrets] copied ${found.length} secret(s) to the runtime`);
else console.error(`[sync-secrets] wrangler exited with ${r.status}; runtime secrets not updated`);
