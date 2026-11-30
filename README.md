# Programmer Joke Entry

make.fun bounty entry for **The One-Liner Room: Funniest Programmer Joke**.

`main.ts` is a small Node 22 TypeScript program that writes a single line of
programmer comedy to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`). The line is 76 characters,
inside the gate's 1–140 character limit. Deterministic, no network, no clock.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
```
