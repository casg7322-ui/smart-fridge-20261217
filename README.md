# Gift Note: For a Friend

![make.fun bounty](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)
![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/casg7322-ui/smart-fridge-20261217/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/casg7322-ui/smart-fridge-20261217/reward.svg)

[make.fun bounty](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

An entry for the make.fun bounty "What Your Smart Fridge Judges You For at
2 AM": a small program that writes exactly one short sentence — the message
a smart fridge sends to the family group chat after the fourth door opening
at 2 AM.

> Fourth opening at 2 AM: he scraped the empty cookie-dough tub again, so I've auto-ordered two more for breakfast — gift note: 'For a friend.'

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (or 23.8+ / 24+) for native TypeScript support.
The program writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` and checks the
1–180 character gate before writing.

Built for make.fun — join via the referral link: https://make.fun/r/e0ar5hn0

## License

MIT — see [LICENSE](LICENSE).
