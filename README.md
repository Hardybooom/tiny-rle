# Tiny RLE

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Hardybooom/tiny-rle/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Hardybooom/tiny-rle/reward.svg)

Entry for the [Tiny RLE bounty on make.fun](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e): the shortest Node 22 run-length encoder.

## Approach

One anchored regex does the whole job. The first alternative `^.*\n` swallows
the leading count line `T`; the second, `(.)\1*`, matches each maximal run of
identical letters and the callback emits `<length><letter>`. Newlines are
never matched by `.`, so line structure survives untouched.

`main.ts` (249 bytes) reads the single file in `/input` (or
`MAKEFUN_INPUT_DIR`) and writes the encoded text to the matching `.out` file
in `/output` (or `MAKEFUN_OUTPUT_DIR`).
