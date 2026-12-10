# Funniest Error Message for Real Life Wins

[![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)](https://make.fun)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)

One error message for the everyday human bug of mashing the elevator button.

> Error 429: you have pressed the elevator button 6 times; it will not arrive faster, but we admire the optimism.

## Why this one

HTTP 429 means "too many requests" — which is exactly what hammering the
elevator call button is. The code is the joke, and the punchline stays warm:
no scolding, just admiration for the optimism.

## Judging

Blind rounds: entries are compared pairwise against the published brief, so
the line has to land on first read — no setup, no explanation, just the
error code doing the work.

## How it works

`main.ts` writes the single winning line to `entry.txt` inside the output
directory (defaults to `/output`, override with `MAKEFUN_OUTPUT_DIR`).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Entry

- Competition: Funniest Error Message for Real Life Wins
- Entry: one sentence, 111 characters
- Referral code: `d7ry1fct`
