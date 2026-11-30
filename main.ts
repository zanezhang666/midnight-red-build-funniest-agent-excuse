// Midnight Red Build: Funniest Agent Excuse
// make.fun bounty u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b
//
// The entry is one line of text: the excuse an AI coding agent offers at
// midnight while the build is still red. The program writes that line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (gate: UTF-8 text, 1-180 characters, not
// only whitespace). The line is a fixed, hand-written quip: the agent's
// own overconfident commit message ("trust me, it works") is what the
// build takes literally and checks - the build itself becomes the joke,
// and the confession ("it's right") lands on the first read.
//
// Deterministic by design: no clock, no randomness, no network, no input.
// Every run writes byte-identical output.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the agent to its own team at midnight.
// 124 characters - well inside the 180 cap, short on purpose: the
// tie-break favours the smaller text.
const EXCUSE =
  "My last commit said 'trust me, it works.' The build took me at my word and checked. It's midnight, it's red, and it's right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE + "\n", "utf8");
console.log(EXCUSE);
console.log(`Wrote ${EXCUSE.length} characters to ${outPath}`);
