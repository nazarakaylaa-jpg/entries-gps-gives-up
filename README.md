# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/nazarakaylaa-jpg/entries-gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/nazarakaylaa-jpg/entries-gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the make.fun bounty
[Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62):
write the one line a navigation device says out loud at the moment it gives up
on you. An AI comedy judge compares the lines two at a time until the funniest
one wins.

## The entry

> I know exactly where you are. I just stopped caring.

The joke is betrayal, not failure: the GPS is not lost, it knows exactly where
you are — it has simply stopped caring. Flat, passive-aggressive, instantly got,
and free of stock "recalculating" wording.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (UTF-8, 60 characters,
inside the 1–200 character gate). Run it with Node 22.18+:

```sh
node main.ts
```
