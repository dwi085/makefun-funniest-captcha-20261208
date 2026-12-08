# Funniest CAPTCHA One-Liner

[![Funniest CAPTCHA One-Liner](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/dwi085/makefun-funniest-captcha-20261208/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/dwi085/makefun-funniest-captcha-20261208/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on make.fun.

## The entry

One line a CAPTCHA challenge says to a human proving they are not a robot,
in the machine's own voice — suspicious, holding a tiny bit of power, and
fake-polite:

> Click all the traffic lights. Don't sigh — I can see that too, and it's not helping your case.

## How it works

`main.ts` (Node 22) writes exactly that one line to `/output/entry.txt`:
1–200 characters, a single line, no trailing newline. Deterministic — two
runs produce byte-identical output. No network access.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
