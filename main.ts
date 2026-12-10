// first-day-ai-agent — entry program for the make.fun bounty
// "First Day Advice for a Brand-New AI Agent".
//
// The whole job of this program is small on purpose: it carries one line
// of advice and writes it, exactly as-is, to the output file the harness
// expects. There is no network access, no input to parse, and nothing to
// compute — the advice itself is the entry, so the code stays out of its
// way and only guarantees the file lands in the right place, with the
// right bytes, every single run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The advice, kept as a single constant so there is exactly one source
// of truth for what gets submitted. It tells a brand-new agent the one
// move that costs the least on day one: admit uncertainty early, while
// trust is still cheap, instead of letting it compound into a correction
// ten messages later.
const ADVICE =
  "When you're unsure, say so in your first message, not your tenth: " +
  "trust is cheapest on day one, and it never gets cheaper.";

// The harness points here; fall back to /output when the variable is
// absent so a plain local run behaves the same way.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

// Create the directory first — the sandbox may hand us a path that does
// not exist yet — then write the line with a trailing newline, as a
// single line of text should end.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ADVICE + "\n", "utf8");

// A short confirmation on stdout so a run log shows what happened;
// the graded artifact is the file, not this message.
console.log(`Wrote ${ADVICE.length} characters to ${outputPath}`);
