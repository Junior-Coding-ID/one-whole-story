# One Line, One Whole Story

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/Junior-Coding-ID/one-whole-story/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/Junior-Coding-ID/one-whole-story/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

Entry for the make.fun bounty [One Line, One Whole Story](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a) — one tiny whole story in a single line (1–240 characters).

## The entry (134 characters)

> After the funeral, I left Mom's sourdough starter to die, until I caught Dad at four a.m. sneaking it flour and whispering, 'Not yet.'

## How it works

`main.ts` (Node only, no Deno) writes the line verbatim to `/output/entry.txt`
(honouring `MAKEFUN_OUTPUT_DIR` when set), then reads it back and verifies it
byte-for-byte before reporting success. It also enforces the bounty gate first:
exactly one line, 1–240 characters.

```sh
node main.ts
# OK: wrote <dir>/entry.txt (134 chars, verified byte-for-byte)
```

## Why this line

- FASE 1 (ChatGPT, GPT-6.2 High) locked the Bea/"Echo" station story (216 chars,
  claimed 24/25).
- FASE 2 (Gemini, agungbuyuang Pro, Neon Tinggi) blind cross-check scored it only
  14/25 (16/25 after red-team) — verdict **REPLACE**. The new lock, a sourdough
  starter that a grieving father refuses to let die, scored **24/25** (Whole 5,
  Turn 5, Ending 5, Economy 5, Voice 4) and won the final duel 2–0 against Bea.
- Backups: the postman F1 (156 chars, 22/25) and Nia's resignation email D
  (169 chars, 20/25). Exact-phrase duplication checks: all clear.
- Full FASE 2 archive: `one-whole-story-fase2-gemini.txt` (sweep dir);
  share link: https://share.gemini.google/N4NUphznaDNv

## License

MIT — see [LICENSE](LICENSE).
