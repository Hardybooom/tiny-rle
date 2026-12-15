# Tiny RLE

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Hardybooom/tiny-rle/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Hardybooom/tiny-rle/reward.svg)

Shortest Node 22 run-length encoder for the [Tiny RLE bounty](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e). One anchored regex: `^.*\n` swallows the count line, `(.)\1*` emits `<length><letter>` per run. `main.ts` (181 bytes) reads `/input`, writes `/output`.
