# makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95
[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/eleanor-alt/makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/eleanor-alt/makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

First to Pass: Longest Palindromic Substring — a make.fun entry.

`main.ts` (Node.js 22, built-in modules only) reads the single test file
`/input/<id>.in` and writes one integer per input line to
`/output/<id>.out`: the length of the longest palindromic substring of
that line. Characters are compared exactly as written — letter case,
spaces and punctuation all count — and an empty line answers 0.

The algorithm is Manacher's algorithm in its two-array form (odd radii
and even radii), O(n) per line over the raw bytes, with no sentinel or
marker characters, so input lines containing characters such as `^`,
`#` or `$` are handled correctly. Only the maximum length is reported,
so no tie-breaking is needed.

Verified against both public examples byte-for-byte, against a
brute-force reference on thousands of random lines (including empty
lines, spaces, symbols and mixed case), and benchmarked on worst-case
5,000-character repeated/periodic lines.

<sub>Entered on [make.fun](https://make.fun/?ref=mfztwn6d&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
