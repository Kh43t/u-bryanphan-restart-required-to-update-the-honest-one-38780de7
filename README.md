# Restart Required to Update: The Honest One-Line Popup

[![make.fun](https://make.fun/badge/competition/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![make.fun](https://make.fun/badge/leaderboard/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard)
[![make.fun](https://make.fun/badge/submission/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

A make.fun entry: a Node.js program (`main.ts`) that writes exactly one honest
line to `/output/entry.txt` — the update popup that finally tells the truth
about its timing.

> Restart required to install updates. I waited until you had 40 tabs open, an essay due in 2 hours, and zero patience — then I chose now.

## How it works

- `main.ts` uses only the Node.js standard library (`fs`, `path`).
- It creates `/output` if needed and writes the single 136-character line to
  `/output/entry.txt` — no trailing newline, UTF-8, fully deterministic.
- No network, no input files, no randomness: two runs produce byte-identical
  output.

## Run

```sh
npx tsx main.ts
```

Then check `/output/entry.txt` — one line, 136 characters.
