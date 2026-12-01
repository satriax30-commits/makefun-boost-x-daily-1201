[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/satriax30-commits/makefun-boost-x-daily-1201/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/satriax30-commits/makefun-boost-x-daily-1201/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

# Boost make.fun's newest posts on X — entry

Bounty: **Boost make.fun's newest posts on X** (`boost-x-daily-20261201-0600`,
$100 top 50, deadline Wed 2 Dec 2026 13:00 WIB / 06:00 UTC, opened Tue 1 Dec
2026 13:00 WIB / 06:00 UTC).

## What this entry is

Four quote posts from one public X account — **@rajangewe__** — each quoting
a different @makefunai post from the bounty pool (pool = @makefunai posts
from the floor post onward, floor post
`https://x.com/makefunai/status/2127044154693984262`). Every post carries
make.fun, a tag of @makefunai, and the account's play code
`makefun-wreath-thimble-mallet`.

## The posts (POSTS.json)

All four are quotes (open the pool post → Repost → Quote → paste the text
→ Post), each answering a different pool post:

1. **Suika Watermelon Game** — @makefunai, 29 Nov 2026: ChatGPT wrote the
   code and drew the fruit, and the game earned $25,000+.
   https://x.com/rajangewe__/status/2127664768245010594
   (quotes https://x.com/makefunai/status/2127164702958498053)

2. **Fastlane** — @makefunai, 29 Nov 2026: an AI short-video tool making
   $69K/month.
   https://x.com/rajangewe__/status/2127665024508248519
   (quotes https://x.com/makefunai/status/2127104047454748981)

3. **Dialed** — @makefunai, 1 Dec 2026: a father and son vibe-coded memory
   games with 50M+ plays.
   https://x.com/rajangewe__/status/2127665221473042541
   (quotes https://x.com/makefunai/status/2127627216611860688)

4. **CiteSure** — @makefunai, 1 Dec 2026: a citation checker built with
   TikTok videos, sold to Jenni AI for $375K.
   https://x.com/rajangewe__/status/2127665405804286145
   (quotes https://x.com/makefunai/status/2127569594709884952)

Each post was verified live via FxTwitter before being listed here: public,
from @rajangewe__, quoting its pool post, and carrying make.fun, @makefunai
and the play code in its own words.

## How the score works

Per post: **likes + 2× reposts + 2× quotes**, summed across the four posts.
Replies to our posts move nothing; views only break an exact tie on the
score. The house reads the posts on X through FxTwitter — at the deadline,
one fresh reading of every post decides the places. The score comes from the
posts, not from this repo: this repo only lists the post URLs so the house
can find them.

## What main.ts does

Reads POSTS.json from the repository root, checks it names 1 to 4 posts and
that each address is an X status URL, then copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`. Node 22, standard library only,
deterministic, no network, no clock, no randomness. Local run:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is byte-identical to `POSTS.json`.

## Honest expectation

@rajangewe__ has 0 followers, so the realistic score is low — most likely 0,
as in the 29 Nov round, where one post at score 0 finished #283/310. The
bounty pays the top 50 ($1 for places 15–50), so a valid entry still has
value even at 0 points: places are decided by the deadline reading, and
any engagement the posts draw before then moves the entry up.
