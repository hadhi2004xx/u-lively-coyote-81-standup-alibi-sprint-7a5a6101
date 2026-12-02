// Standup Alibi Sprint: the funniest one-line excuse for missing the
// morning standup. The joke picks one recognisable thing, an alarm clock,
// and snaps the setup: the alarm and the snooze button formed a union
// overnight and are now negotiating better working hours. Gate: UTF-8,
// 1 to 180 characters, one line. Verified this session: writes 144
// characters, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I missed standup because my alarm clock and my snooze button ",
  "formed a union overnight and are now negotiating better working hours on my behalf.",
];
const line = parts.join("");
const MAX = 180;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
