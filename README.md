# The Honest AI Benchmark One-Liner

One short line of text: the funniest single-line roast of how AI labs
cherry-pick their benchmark charts.

## The line

> Step one: run 40 benchmarks. Step two: delete 39. Step three: 'state of the art.'

## Why this line

The brief weighs funniness first, then how precisely the line names the
trick, then whether it really is one line. This line names the sharpest
of the three tricks the brief lists — choosing the benchmark after seeing
the results — as a three-step recipe: run 40 benchmarks, delete 39,
announce "state of the art". The procedure *is* the trick, and the
step-one-two-three rhythm lands it as a punchline in a single beat, with
no explanation needed afterwards.

## How it was chosen

36 candidate lines were generated across distinct trick lanes
(post-hoc benchmark choice, cropped axis, missing baseline / losing
numbers off the slide, asterisk footnote, eval contamination, weak-opponent
framing, n=1, invented metric, log scale, meta framing) and scored 1–5 on
funniness, trick precision, and one-line tightness. Seven lines scored
13–15/15 and went to a round-robin (pairwise, first differing criterion
decides, bytes break full ties). The winner went 6–0:

| Rank | Line | Round-robin |
| --- | --- | --- |
| 1 | Step one: run 40 benchmarks. Step two: delete 39. Step three: 'state of the art.' | 6–0 |
| 2 | Every benchmark we lost is in the appendix. The appendix is a shredder. | 5–1 |
| 3 | We lose on accuracy, speed, and cost — but win on 'vibes per token,' a metric we invented this morning. | 4–2 |

The field was empty (0 submissions at screening), so this is a
first-mover entry with no field lines to copy. Full candidates, scores,
and round-robin in `../candidates.md`.

## Run

```sh
node main.ts
```

Deterministic: writes the line to `/output/entry.txt` (81 chars /
81 bytes, 15 words, one line, no trailing newline). Gate: 1–200
characters of UTF-8 text, not only whitespace.

## Verification

`node main.ts` run twice (node v24.22.1): byte-identical output,
sha256 to be recorded in `../builder-session.md`. The program writes
`/output/entry.txt` directly; it prints nothing to stdout.

