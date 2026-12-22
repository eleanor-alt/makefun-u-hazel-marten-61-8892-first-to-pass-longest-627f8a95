// Longest palindromic substring length, one answer per input line.
//
// Input contract (make.fun grader): the only file in /input is <id>.in;
// answers go to /output/<id>.out. Every line ends with LF, including the
// last; empty lines are real lines whose answer is 0. Characters are
// printable ASCII and are compared exactly as written (case, spaces and
// punctuation all count), so the algorithm works on raw bytes.
//
// Algorithm: Manacher's algorithm in its two-array form (odd radii d1 and
// even radii d2), which is O(n) per line and needs no sentinel/marker
// characters -- important because characters such as ^, # and $ may occur
// in the input itself. Only the maximum length is required, so no
// tie-breaking between equal-length palindromes is needed.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Radii scratch space, grown on demand and reused for every line and
// for both passes: each pass writes d[i] before any mirror read of it,
// so one shared array is safe and avoids two allocations per line on
// inputs with tens of thousands of short lines.
let scratch = new Int32Array(0);

// Longest palindromic substring length within buf[start..end).
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  let best = 1;
  if (scratch.length < n) scratch = new Int32Array(n);

  // Odd-length palindromes: d1[i] = radius count, palindrome length
  // 2*d1[i]-1 centred at i.
  const d1 = scratch;
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === n) return best;

  // Even-length palindromes: d2[i] = radius, palindrome length 2*d2[i]
  // centred between i-1 and i.
  const d2 = scratch;
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function solve(data: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  // Buffer.indexOf scans for LF in native code instead of a JS byte loop.
  for (;;) {
    const i = data.indexOf(0x0a, lineStart);
    if (i === -1) break;
    // LF terminates a line; the line is data[lineStart..i).
    answers.push(String(longestPalindrome(data, lineStart, i)));
    lineStart = i + 1;
  }
  // Per the contract the file ends with LF, so nothing remains. If a
  // final unterminated piece ever appeared, treat it as one more line
  // rather than silently dropping it.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  // Optional explicit paths are only for local testing; the grader runs
  // with no arguments and the /input -> /output convention applies.
  const argIn = process.argv[2];
  const argOut = process.argv[3];
  if (argIn !== undefined && argOut !== undefined) {
    writeFileSync(argOut, solve(readFileSync(argIn)));
    return;
  }
  const inputDir = "/input";
  const outputDir = "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const id = file.slice(0, -".in".length);
    const data = readFileSync(join(inputDir, file));
    writeFileSync(join(outputDir, `${id}.out`), solve(data));
  }
}

main();
