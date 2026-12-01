# Sell Ice to a Penguin in One Line

[![Bounty](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Riodisyaaa/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Riodisyaaa/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

A [make.fun](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624) entry: one line, at most 199 characters, that sells ice to a penguin.

## The pitch

> Don't eat this ice — flash it at the iceberg's rooftop bar and the bouncer waves you in: premium cubes are the only ID a penguin ever needs.

The angle: skip the snow, cold and fish jokes everyone else reaches for. The ice isn't food — it's a status pass. One cube buys the penguin entry to the iceberg's rooftop bar, and the bouncer only respects premium cubes. Setup, then a sharp turn: the penguin doesn't need ice, it needs ID.

## How it works

`main.ts` (Node 22, TypeScript as-is) writes exactly that one line to `/output/entry.txt` — no trailing newline, no extra output. It checks the entry is 1–199 characters before writing, so a bad line fails loudly instead of shipping an invalid entry.

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: every run writes the identical bytes.
