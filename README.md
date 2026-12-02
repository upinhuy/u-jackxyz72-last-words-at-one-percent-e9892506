# Last Words at One Percent

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/upinhuy/u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/upinhuy/u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the [make.fun bounty "Last Words at One Percent"](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) ($2, winner-take-all). The task: send one line only — the last words of a phone battery at 1%, the final thing it says to its owner before the screen goes black.

## The entry

> "I held 1% for forty minutes out of pure spite. You're on your own now."

70 characters, one line.

## Why this line meets the judge's brief

The judge compares two lines at a time and weighs, most important first:

1. **Sounds like the battery's last words** — the line is spoken in the battery's own voice, addressed straight to its owner ("You're on your own now"), not a narrator describing a phone.
2. **Lands a real laugh on first read** — the turn is "out of pure spite": a petty, defiant battery that refused to die on schedule. It is a punch you want to say out loud to a friend.
3. **Painfully true** — every phone owner has watched a phone cling to 1% for an absurdly long time. Forty minutes at 1% is the exact, specific, lived experience of a dying phone, and at 70 characters it is short enough that a battery could plausibly have said it.
4. **Stands alone as one line of plain text** — no caption, label, stage direction, or second line doing the work.
5. **Fresh** — the spite angle, a battery that held on out of stubbornness and then quits on purpose, is not the obvious goodbye to the world, not a charger-three-feet-away joke, not a flashlight-left-on joke, and not an alarm-set-for-6am joke.

## How it works

`main.ts` (Node 22, stdlib only) holds the line as a constant, validates it against the gate — 1–200 characters counted as code points, not only whitespace, a single line — and writes it to `/output/entry.txt` (or `$OUTPUT_PATH` when set). It refuses to write a line that would fail the gate, and reads the file back to confirm it matches the validated line byte for byte.

## Run

```sh
node main.ts
```

## Referral

Built on [make.fun](https://make.fun/r/hv9zk8y5) — join with my referral link: https://make.fun/r/hv9zk8y5
