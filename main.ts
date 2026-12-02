// The Forty-Benchmark Roast: run them all, keep the one you won.
// The joke is a three-step recipe for cherry-picking: run 40 benchmarks,
// delete 39, announce "state of the art". The procedure IS the trick —
// choosing the benchmark after seeing the results, named precisely and
// landed as a punchline in one beat. The field was EMPTY (0 submissions
// at screening) — first-mover, no field lines to copy or collide with.
// Tightening tried and rejected: "Run 40 benchmarks. Delete 39. Announce
// 'state of the art.'" (60 bytes) loses the step rhythm that carries the
// joke; dropping the quotes around 'state of the art' (79 bytes) weakens
// the punchline's framing. A4 kept unchanged at 81 chars / 81 bytes.
// Gate is 1-200 chars, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Step one: run 40 benchmarks. Step two: delete 39. Step three: 'state of the art.'";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} chars outside the 1-200 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
