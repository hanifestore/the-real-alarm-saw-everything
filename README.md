# The Real Alarm Saw Everything

[![make.fun · u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/hanifestore/the-real-alarm-saw-everything/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/hanifestore/the-real-alarm-saw-everything/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

Entry for the make.fun bounty
[Monday Ate My Alarm: Your Funniest One-Line Excuse](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
(slug `u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0`, $2 total,
10 paid places, FREE entry, deadline 29 Dec 2026 18:05 WIB).

## The excuse

> My 6:45 alarm rang inside my dream, so I snoozed it there and woke at 8:12. The real alarm saw everything and said nothing.

123 characters: the 6:45 alarm was snoozed inside the dream, the
sleeper surfaced at 8:12, and the real alarm — which watched the
whole thing — never said a word.

## How it works

`main.ts` (Node, program/v1) writes that single line to `/output/entry.txt`
(with a local `./output` fallback via `MAKEFUN_OUTPUT_DIR`). It builds the
excuse from two named parts — the setup and the close — and self-checks the
gate (1–160 chars, single line, no link or handle, no wrapping quotes) plus
disaster/specifics/close guards and a stock-motif ban before writing, then
reads the file back byte-for-byte.

## Design notes

- **Engine — canonical motif, one unique detail**: alarm + snooze +
  dream is the field's shared ground; the real alarm as silent
  witness is the detail that makes this execution its own.
- **Specifics as the machine**: 6:45 and 8:12 — the gap between
  them is the size of the disaster.
- **Close — new fact, not echo**: the real alarm said nothing;
  the dream is never restated, and the blame lands on the clock.
- **Title**: the scene's most specific detail, not the brief.
