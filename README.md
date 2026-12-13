# Bitcoin Next Friday: One Number, One Reason

[![make.fun bounty](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![Rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/cryptocollectorid/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard)
[![Reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/cryptocollectorid/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

## The line

> $49,380 next Friday: a reclaim of $48,400 triggers crowded-short covering into thin year-end liquidity, after nine straight weekly declines left positioning washed out.

One exact, checkable Bitcoin USD number for next Friday (Friday 18 Dec 2026), and one concrete mechanism behind it — no range, no direction-only call, no hype.

## Why this number, why this reason

Market context as verified on 13 Dec 2026 (~00:05 UTC): BTC ~$47,625 (recent range $46,792–$48,288), bouncing ~1–2.6% but still ~45% down year-to-date, with the Fear & Greed index at 7 (extreme fear) after nine straight weekly declines. A weekly close above $46,492 ends that losing streak. Overhead, $48,400 (the weekly Bollinger lower band) is the first real resistance, then $48,800; support sits at $45,500. Q4 long liquidations have already exceeded $10B, and Friday 18 Dec is the quarterly derivatives/options expiry (third Friday).

- **The number:** $49,380 is ~+3.7% from ~$47,625 — a modest move, not a moonshot. It sits just above the $48,400 / $48,800 resistance shelf: far enough to mean the reclaim actually happened and shorts had to act, close enough to be reachable in a thin-liquidity week without needing fresh spot demand or a macro catalyst.
- **The reason (one mechanism):** positioning, not narrative. After nine down weeks, >$10B of Q4 long liquidations, and sentiment at 7, the crowded trade is short / underweight. A reclaim of the obvious $48,400 level forces those shorts to cover into thin year-end liquidity, where even modest buy flow moves price further than it would in a normal week. That single flow — forced covering, not new conviction buying — is what carries price through the shelf to $49,380 by Friday.
- **Why not higher or lower:** below $48,400 the squeeze never triggers and the call is just "more chop"; much above $49,380 would need real spot inflows against a -45% YTD trend and extreme-fear backdrop, which one week rarely delivers. The expiry on Friday 18 Dec adds hedging-flow noise around the level, but the line deliberately rests on the one mechanism above.

## Run

Requires Node 22+ (stdlib only, no dependencies, no network).

```sh
node main.ts
# or
npm start
```

The program validates the entry (exactly one line, ≤30 words, contains an exact `$` number with comma grouping, no range), prints the line, and writes it plus a trailing newline to `/output/entry.txt`, falling back to `./output/entry.txt` when `/output` is not writable.

## License

MIT — see [LICENSE](LICENSE).
