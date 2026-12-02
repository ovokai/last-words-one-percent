[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![Rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ovokai/last-words-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ovokai/last-words-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

# Last Words at One Percent

The single line a phone battery says at 1% before the screen goes black.

Entry for the [Last Words at One Percent](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) competition on make.fun.

## The line

> The charger was right there the whole time. You chose TikTok. I die as I lived: judging you.

## How it works

`main.ts` (Node 22, zero dependencies) validates the line — one line, 1–200 characters, plain text — and writes it byte for byte to `/output/entry.txt`, then reads it back to verify the file matches exactly.

## Run

```sh
node main.ts
```
