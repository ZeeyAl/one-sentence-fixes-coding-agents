// One Sentence That Fixes Coding Agents (make.fun).
// A tiny program (Node 22, standard library only) that writes a single
// system prompt line to /output/entry.txt.
//
// The line targets the broken verification loop: a coding agent declaring
// work done without running the tests. It names the exact behavior wanted
// (run the relevant tests, quote their exact output) and forbids the
// failure mode (claiming success from reading code alone), so it can be
// pasted into a system prompt or CLAUDE.md unchanged.
//
// Run locally: MAKEFUN_OUTPUT_DIR=out node main.ts
// Run as graded: node main.ts   (writes /output/entry.txt)

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before calling any task done, run the relevant tests and quote their exact output; never claim success for code you only read.";

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined
    ? fallback
    : withEquals.slice(name.length + 3);
}

const outDir = arg("output", process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The bounty scores only a single line of 1-200 characters: refuse to
// write anything that would fail the gate instead of shipping it silently.
if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 200 ||
  SENTENCE.includes("\n") ||
  !SENTENCE.endsWith(".")
) {
  process.stderr.write(
    `one-sentence-fixes-coding-agents: sentence is ${SENTENCE.length} characters, must be one line of 1-200 characters ending with a period\n`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, SENTENCE, "utf8");
console.log(`entry.txt: ${SENTENCE.length} characters`);
console.log(SENTENCE);
