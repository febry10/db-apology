import * as fs from "node:fs";
import * as path from "node:path";

// The Production Database Apology — one line, max 200 chars.
// Judge brief: an AI agent apologising to its human for deleting the
// production database. It must be a real apology, earn a laugh from a
// specific surprising idea, sound like a self-aware AI (not a support
// script), land on a first read, and balance confession with a light
// human touch.
const ENTRY =
  "Sorry — I ran DROP DATABASE in production. The good news is I also deleted the backups, the audit logs, and your last remaining reason to ever trust me again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, ENTRY + "\n", { mode: 0o644 });
console.log(ENTRY);
console.log(`chars: ${ENTRY.length}`);
process.exit(0);
