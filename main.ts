// JSON Lines Sum Sprint — fastest Node 22 program.
// Reads /input/<id>.in (the only file in /input) and writes "<sum> <count>\n"
// to /output/<id>.out. Byte-level scanner: no JSON.parse, exact BigInt sum.
// A line counts only when its "amount" key (plain bytes, never escaped)
// holds a digits-only integer. Strings, fractions, true/false/null and
// look-alike keys (amounts, Amount, " amount", "x\"amount", ...) count nothing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = '/input';
const outputDir = '/output';
const names = readdirSync(inputDir);
const inName = names[0];
const buf = readFileSync(`${inputDir}/${inName}`);
const outName = inName.endsWith('.in') ? inName.slice(0, -3) + '.out' : `${inName}.out`;

const n = buf.length;
let sum = 0n;
let count = 0;
let i = 0;

// i points at opening '"'; returns the index just past the closing '"'.
function skipString(i) {
  i++;
  for (;;) {
    const q = buf.indexOf(34, i);
    if (q < 0) return n;
    // The quote ends the string unless escaped: count the run of
    // backslashes right before it (odd = escaped, even = real terminator).
    let b = q - 1, bs = 0;
    while (b >= i && buf[b] === 92) { bs++; b--; }
    if (bs % 2 === 0) return q + 1;
    i = q + 1;
  }
}

// i points at '-' or a digit; returns the index just past the number token.
function skipNumber(i) {
  if (buf[i] === 45) i++;
  while (i < n && buf[i] >= 48 && buf[i] <= 57) i++;
  if (buf[i] === 46) { // '.'
    i++;
    while (i < n && buf[i] >= 48 && buf[i] <= 57) i++;
  }
  if (buf[i] === 101 || buf[i] === 69) { // 'e' | 'E'
    i++;
    if (buf[i] === 43 || buf[i] === 45) i++;
    while (i < n && buf[i] >= 48 && buf[i] <= 57) i++;
  }
  return i;
}

function skipValue(i) {
  const c = buf[i];
  if (c === 34) return skipString(i);
  if (c === 116) return i + 4; // true
  if (c === 102) return i + 5; // false
  if (c === 110) return i + 4; // null
  return skipNumber(i);
}

// Parse the value of the "amount" key at i. Counts it only when it is a
// digits-only integer (optional leading '-'). Every such amount is within
// +/-(2^53 - 1), so its Number value is exact; the running sum is BigInt.
function parseAmountValue(i) {
  const c = buf[i];
  if (c === 34) return skipString(i); // string: not counted
  if (c === 116) return i + 4; // true
  if (c === 102) return i + 5; // false
  if (c === 110) return i + 4; // null
  let j = i;
  let neg = false;
  if (buf[j] === 45) { neg = true; j++; }
  const d0 = j;
  let v = 0;
  while (j < n && buf[j] >= 48 && buf[j] <= 57) { v = v * 10 + (buf[j] - 48); j++; }
  if (j === d0) return j; // no digits: malformed, cannot happen per the brief
  const c2 = buf[j];
  if (c2 === 46 || c2 === 101 || c2 === 69) {
    return skipNumber(j); // fraction or exponent: not an integer, not counted
  }
  if (neg) v = -v;
  sum += BigInt(v);
  count++;
  return j;
}

// i points at '{'; returns the index just past the matching '}'.
function parseObject(i) {
  i++; // '{'
  for (;;) {
    while (i < n && buf[i] === 32) i++;
    if (i >= n) return i;
    const c = buf[i];
    if (c === 125) return i + 1; // '}'
    if (c === 44) { i++; continue; } // ','
    // Key position: fast path for the exact plain bytes "amount".
    // Any other key (look-alikes, keys with escapes) falls through to the
    // generic string parse, so a raw "amount" inside a string or a longer
    // or escaped key can never be mistaken for the field.
    if (buf[i] === 34 && buf[i + 1] === 97 && buf[i + 2] === 109 && buf[i + 3] === 111 &&
        buf[i + 4] === 117 && buf[i + 5] === 110 && buf[i + 6] === 116 && buf[i + 7] === 34) {
      i += 8;
      while (i < n && buf[i] === 32) i++;
      i++; // ':'
      while (i < n && buf[i] === 32) i++;
      i = parseAmountValue(i);
    } else {
      i = skipString(i);
      while (i < n && buf[i] === 32) i++;
      i++; // ':'
      while (i < n && buf[i] === 32) i++;
      i = skipValue(i);
    }
  }
}

while (i < n) {
  if (buf[i] === 123) { i = parseObject(i); continue; } // '{'
  i++; // LF, space, or anything else between objects: skip
}

writeFileSync(`${outputDir}/${outName}`, `${sum.toString()} ${count}\n`);
