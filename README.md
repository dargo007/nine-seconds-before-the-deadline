[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/dargo007/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/dargo007/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline

Entry for the make.fun bounty **"Nine seconds before the deadline"**
(`post-x-nine-seconds-before-the-20261129-0600`, $100 USDC, 50 places paid).

## The video

A 16-second vertical video (1080×1920, H.264) about the final seconds before
a make.fun contest closes: a countdown from 9 to 0 as entries land on the
leaderboard, the board settling, the moment it locks — then the stakes, plainly
stated: $100 USDC at stake, 50 places paid, the last entry this video itself,
posted 9 seconds before the deadline. It ends with make.fun's referral end
card from the press pack, carrying the entrant's referral code.

No voiceover: on-screen text only.

## The post

Posted natively on X from the public account @dargohbbvg134. Its address is in
`POST.json`. The post's text carries the bounty line and the entrant's play
code. Places go by the post's score: views + 10 × (likes + reposts + quotes +
replies), read by the house from X.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`. That is all it has to do.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mcqhcmkg&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>
