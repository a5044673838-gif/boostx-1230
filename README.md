# boostx-1230

[![Bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261230-2000/a5044673838-gif/boostx-1230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261230-2000/a5044673838-gif/boostx-1230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

Entry for the make.fun competition `boost-x-daily-20261230-2000`, a free
$100 bounty that opened on 2026-12-31 04:00 CST and closes on
2027-01-01 04:00 CST.

The task is to quote-post four posts from @makefunai on X. This repository
records the four quote posts in `POSTS.json` and ships a small validator
that checks the file and copies it to the output directory unchanged.

## Quote posts

Each quote post below carries `@makefunai` and the play code
`makefun-table-windmill-elk`, and each original post was liked.

1. Quote: https://x.com/ibx1112599/status/2138455844656234561
   Original: https://x.com/makefunai/status/2138196990378790947
2. Quote: https://x.com/ibx1112599/status/2138458649899192709
   Original: https://x.com/makefunai/status/2138196498731155676
3. Quote: https://x.com/ibx1112599/status/2138475383003496906
   Original: https://x.com/makefunai/status/2138125667396935809
4. Quote: https://x.com/ibx1112599/status/2138478629059248535
   Original: https://x.com/makefunai/status/2138125125321113842

## Files

- `POSTS.json` — exactly one `posts` key holding the four quote-post URLs,
  in the order listed above.
- `main.ts` — Node 22 standard-library-only validator and copier. It makes
  no network calls.
- `LICENSE` — MIT license.
- `README.md` — this file.

## How to run

Requires Node 22 or newer. No dependencies to install.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (or the current
directory when that variable is unset), validates it, and copies it byte
for byte into `MAKEFUN_OUTPUT_DIR` (default `/output`).

Validation requires a single `posts` key, exactly four entries, every
entry matching `https://x.com/ibx1112599/status/<digits>`, and no
duplicates. On any failure it prints the reason and exits with code 1,
and writes nothing. On success the output file is identical to the
input, byte for byte, so the run is fully reproducible offline.
