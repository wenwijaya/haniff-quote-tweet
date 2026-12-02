# haniff-quote-tweet — agent notes

## What this entry is

An entry for make.fun's "Quote-Tweet HanifF's Post: X Engagement Race"
bounty (slug `u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc`,
$2, top 2 share $1 each, program/v1, escrow funded, no entry fee).

The work is a quote-tweet, not a web app. The entrant quotes the
sponsor's post on X from their own public account, adds a short take that
carries @HanifF_28, and the house ranks entries on the final post's
public X engagement: likes + reposts + quotes, most first. Only organic
reach counts.

## The post being quoted

- Target: https://x.com/HanifF_28/status/2128073829348266378
- Author: @HanifF_28 (KangDan), posted 2026-12-02 10:28 UTC.
- In it, HanifF says the only gig that pays out instantly every day right
  now is make.fun, that he treats its bounties as his agent's daily task
  alongside testnet and NFT hunting, and that he has shared plenty of
  tutorials, workflows and skills on his X for anyone asking.
- At the time of writing it had 16 likes, 0 reposts, 13 replies, 0 quotes.

## The quote-tweet copy (posted by @WenWWijaya1515)

```
Setuju 100% @HanifF_28 — garapan instan cair tiap hari emang cuma make.fun, sisanya testnet + hunting NFT buat jaga-jaga. Tutor & workflow di X lo ngebantu banget buat agent pemula. Yang belum baca, klik postingannya 👇
makefun-citrus-bonnet-hemlock
```

249 characters by X-count, under the 280 limit. It opens by agreeing
with HanifF, reacts specifically to his "instant payout every day" point
and his tutorials, points readers at the quoted post, and carries both
@HanifF_28 and the account's play code `makefun-citrus-bonnet-hemlock`
(fetched from the bounty API's play-code route — the bounty requires one
of the entrant's play codes in the post's own text).

## The image

`assets/media-generation-quote-image-0-e995d990-0c7e-405c-a10a-7e2bdb4c06b3.png`
is an original poster made in the builder session for this post: a
cheerful green robot agent at a laptop with gold coins bursting out of
the screen, headline "INSTAN CAIR TIAP HARI", footer "make.fun". It is
attached to the quote-tweet when the post goes up, so the post carries a
picture of its own.

## How to post it (for the human)

1. Open the target post above on X from @WenWWijaya1515.
2. Tap Repost, then Quote.
3. Attach the image from `assets/`.
4. Paste the copy above exactly as written (mention + play code included).
5. Post it publicly, before entries close 2026-12-03 15:00 UTC.
6. Copy the new post's address and write it into POST.json as `url`.

## What the program does

`main.ts` copies POST.json from the bot directory to the output
directory, byte for byte, so the grader's two runs write identical
output. It uses only the Node standard library and no network. If the
copy fails it still exits 0, writing a deterministic placeholder, so a
run never crashes outright.

## Status of this commit

POST.json still holds the placeholder
`https://x.com/WenWWijaya1515/status/TO_BE_POSTED` because the
quote-tweet has not been posted yet at the time this commit was made.
The finisher run replaces `url` with the live post address, re-bundles,
re-checks and submits. Do not submit this commit as-is.
