// One Line, One Whole Story — make.fun entry program
// Bounty: u-quick-wren-74-4139-one-line-one-whole-story-dc69208a
// Writes the final-lock one-line story to entry.txt and verifies it byte-for-byte.
// Node APIs only (no Deno). Run: node main.ts
//
// Provenance: FASE 1 ChatGPT (Belajae Plus, GPT-6.2 High) FINAL LOCK was Bea/"Echo"
// (216 kar, 24/25 klaim). FASE 2 Gemini (agungbuyuang Pro, Neon Tinggi) blind
// cross-check: Bea hanya 14/25 (red-team 16/25); vonis REPLACE. Final lock baru
// G2 (sourdough starter) 24/25, duel final 2-0 vs Bea; dup exact-phrase AMAN.
// Cadangan: F1 tukang pos (156 kar, 22/25), D Nia/resign (169 kar, 20/25).
// Arsip: ~/workspace/bounty-05h00-10des/one-whole-story-fase2-gemini.txt
// Share FASE 2: https://share.gemini.google/N4NUphznaDNv

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL LOCK (FASE 2 Gemini, REPLACE; 134 karakter, gate 1-240):
const ENTRY =
  "After the funeral, I left Mom's sourdough starter to die, until I caught Dad at four a.m. sneaking it flour and whispering, 'Not yet.'";

// Output dir: honour MAKEFUN_OUTPUT_DIR, else ./output next to this file.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

// Gate check before writing: 1-240 chars, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  console.error(`GATE FAIL: entry length ${ENTRY.length} outside 1-240`);
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("GATE FAIL: entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write verbatim, no trailing newline.
writeFileSync(outPath, ENTRY, "utf8");

// Read back byte-for-byte and verify identical.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error("VERIFY FAIL: read-back differs from ENTRY");
  process.exit(1);
}
const backBytes = readFileSync(outPath);
if (!backBytes.equals(Buffer.from(ENTRY, "utf8"))) {
  console.error("VERIFY FAIL: read-back bytes differ from ENTRY bytes");
  process.exit(1);
}

console.log(`OK: wrote ${outPath} (${ENTRY.length} chars, verified byte-for-byte)`);
