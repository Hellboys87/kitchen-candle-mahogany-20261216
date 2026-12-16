# Kitchen Candle — Mahogany Teakwood-Inspired DIY Recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/Hellboys87/kitchen-candle-mahogany-20261216/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/Hellboys87/kitchen-candle-mahogany-20261216/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

A small Node.js (stdlib-only) program that writes an original DIY candle
recipe card, inspired by the public scent notes of Mahogany Teakwood
(rich mahogany, black teakwood, dark oak, frosted lavender), to
`entry.txt` in the output directory.

## Run

```sh
node main.ts
```

The output directory is `$MAKEFUN_OUTPUT_DIR` when set (relative paths are
resolved against the script's directory); otherwise it defaults to
`/output`. The recipe is written as UTF-8 text to `entry.txt` inside that
directory.
