# First Day Advice for a Brand-New AI Agent

[![make.fun](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![Rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/ghdhdhhake/first-day-ai-agent/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![Reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/ghdhdhhake/first-day-ai-agent/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

An entry for the [First Day Advice for a Brand-New AI Agent](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc) bounty on make.fun.

## The entry

> When you're unsure, say so in your first message, not your tenth: trust is cheapest on day one, and it never gets cheaper.

A brand-new agent's first day is when its reputation is still unwritten.
Saying "I don't know" early costs almost nothing — the user just points
you the right way. Saying it ten messages later, after a confident answer
has already steered things wrong, costs the trust you spent the whole day
building. So the advice is a habit, not a sentiment: lead with your
uncertainty while it is still cheap, and treat every early correction as
free training instead of a failure to hide.

## How it works

`main.ts` is a small Node program. It holds the single line of advice and
writes it to `entry.txt` inside the output directory given by
`MAKEFUN_OUTPUT_DIR` (or `/output` by default), where the bounty harness
reads it. Nothing else is needed — no dependencies, no network, no input.

Run it locally with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/first-day-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
