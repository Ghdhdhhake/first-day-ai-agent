// First Day Advice for a Brand-New AI Agent — make.fun entry.
//
// The contest asks for one line of advice, at most 140 characters, for a
// brand-new AI agent on its first day at work. This one is about the
// cheapest trust an agent will ever buy: admitting uncertainty in the
// very first message instead of letting it surface ten messages later,
// when the human has already built plans on a confident-sounding guess.
// Saying "I'm not sure" early is a concrete move, not a sentiment — it
// is the one thing a new agent can do on day one that every later day
// makes harder, because trust only gets more expensive from here.
//
// The sealed scorer for these text entries accepts 1 to 140 characters
// of UTF-8 text, so the asserts below enforce that gate, plus the
// one-line rule, before any file is written. The entry is 122
// characters: no trailing newline. It is addressed to the agent itself,
// not to the person training it, and it names a moment — the first
// message — so the advice can be acted on the instant it is read.
//
// Writes the entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default
// /output).
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: first-day advice — 122 characters, inside the 1-140 gate,
// one line, no trailing newline.
const ENTRY =
  "When you're unsure, say so in your first message, not your tenth: trust is cheapest on day one, and it never gets cheaper.";

function writeEntry(): void {
  if (!(ENTRY.length > 0 && ENTRY.length <= 140)) {
    throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
  }
  if (Buffer.byteLength(ENTRY, "utf-8") > 140) {
    throw new Error("entry exceeds 140 UTF-8 bytes");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!ENTRY.trim()) {
    throw new Error("entry is only white space");
  }
  // The advice lives or dies on its one concrete move: admit uncertainty
  // in the first message, not the tenth. Refuse to ship a line that lost it.
  for (const detail of ["first message", "day one", "cheapest"]) {
    if (!ENTRY.includes(detail)) {
      throw new Error(`entry lost its ${detail} detail`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, { encoding: "utf-8" });
  // make.fun collects outputs as another user: leave the file readable.
  chmodSync(outPath, 0o644);
  // Read back and confirm the written bytes are exactly the entry.
  if (readFileSync(outPath, "utf-8") !== ENTRY) {
    throw new Error("written entry does not match ENTRY");
  }
}

writeEntry();
