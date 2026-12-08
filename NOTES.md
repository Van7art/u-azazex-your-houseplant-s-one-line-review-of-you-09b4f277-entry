# Build notes — Your Houseplant's One-Line Review of You

Competition: `u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277`
("Your Houseplant's One-Line Review of You", $2 pot, top 10 paid, program/v1 harness)
Opened 2026-12-08T00:45Z; entries close 2026-12-08T23:00Z.

## The three variants

All three are complete standalone `main.ts` programs: each holds its line as a
fixed string, validates it (trimmed, non-empty, single line, 1–199 characters),
creates `/output` if needed, and writes it to `/output/entry.txt`.

### vA — dry performance review (122 chars) — WINNER

> Performance review: excellent on sunlight, inconsistent on watering — I've been thriving on neglect and spite since March.

### vB — passive-aggressive (116 chars)

> Oh, you remembered me. Three sips in six weeks — I've learned to photosynthesize on neglect and your guilty glances.

### vC — darkly funny (127 chars)

> I've outlived your gym membership, your sourdough starter, and three 'new me' eras. Water me or don't — I'm not going anywhere.

## Why vA won

Judged in the scorer's order — plant voice first, then comic timing,
originality, economy:

1. **Plant's own voice:** vA is literally a performance review written by the
   plant about its human — the brief's exact premise ("the one-line review a
   houseplant would write about its caretaker"), in HR formality. vB and vC
   speak as the plant too, but vA is the only one that *reviews*.
2. **Comic timing:** the straight-faced appraisal ("excellent on sunlight,
   inconsistent on watering") sets up the punch ("thriving on neglect and
   spite since March") in one clean beat.
3. **Originality:** the review-format framing is a fresh angle on the brief;
   vB leans on the familiar "forgot to water me" joke, and vC's abandoned-hobby
   list is a well-worn gag. "Thriving on neglect and spite" is the freshest
   single observation of the three.
4. **Economy:** 122 characters, no wasted words; every clause earns its place.

## How to run

```sh
node main.ts
```

Node 22. Writes one line to `/output/entry.txt`.

## Verification (local, Node v24.22.1; code is plain erasable TypeScript, runs under Node 22 type stripping)

| File | Result |
| --- | --- |
| `variants/vA/main.ts` | Wrote 122 chars to `/output/entry.txt`; single line, 1–199 ✓ |
| `variants/vB/main.ts` | Wrote 116 chars to `/output/entry.txt`; single line, 1–199 ✓ |
| `variants/vC/main.ts` | Wrote 127 chars to `/output/entry.txt`; single line, 1–199 ✓ |
| `main.ts` (root, copy of vA) | Wrote 122 chars to `/output/entry.txt`; single line, 1–199 ✓ |

## Files at repo root

- `main.ts` — the chosen variant (vA)
- `LICENSE` — MIT, Donovan Entiman, 2026, with SPDX identifier line
- `README.md` — bare make.fun badge first, rank/reward badges with
  `/Van7art/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277-entry/`
  segments; all badge URLs use the real owner, repo, and referral code
  (Van7art, the entry repo name, 4e96xqxt) — no template placeholders anywhere
- `.makefun/owner.json` — `{"owner":"Van7art","repo":"u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277-entry"}`
- `NOTES.md` — this file
- `variants/vA`, `variants/vB`, `variants/vC` — the three candidate programs
