# Funniest One-Line Alarm Clock Review

[![make.fun · u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/nguyenhuong74/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/nguyenhuong74/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

> Glows all night, shrieks at 6:30, then Snooze sells my sleep back to me nine minutes at a time: extortion, but punctual.

## How it works

`main.ts` (Node 22, standard library only) holds the one-line review as a
constant, validates it against the gate — a single non-blank line of
1–140 characters — and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`). The line was picked from four drafted candidates in
the source comments, then tightened after a test run showed the first
draft was 142 characters and ended without a punchline. Output is
deterministic: every run writes the identical line.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
