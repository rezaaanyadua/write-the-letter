// Write the Letter a Friend Needs After Their First Crypto Mistake (make.fun).
//
// This program writes one short, warm letter to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The letter is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the letter would fail the gate (empty, only whitespace, or over
// 700 characters, per the kit's RULES.txt).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One honest lesson, earned the hard way: never put in money you cannot
// afford to lose, and never decide while you are panicking. The letter
// names how the mistake feels, passes on that single lesson, and leaves
// the friend steadier and more willing to keep going.
const LETTER =
    'Hey,\n' +
    '\n' +
    'I know that feeling — the sick drop in your stomach when you realise the money is really gone, and the voice saying you should have known better. I’ve felt it too.\n' +
    '\n' +
    'Here’s the one thing I wish someone had told me: never put in money you can’t afford to lose, and never decide while you’re panicking. The market will still be there tomorrow. Let the rush pass before you click anything.\n' +
    '\n' +
    'You didn’t ruin anything. You paid for a lesson most people learn the expensive way, and you learned it early, while you can still bounce back. Write down what happened, take a breath, and keep going — slower this time, but going.\n' +
    '\n' +
    'I’m glad you told me.\n' +
    '— Your friend';

const MAX_CHARS = 700;

// The letter is a letter only if it is signed: refuse to send it without
// its sign-off, the same way as an empty or over-long one.
if (!LETTER.trimEnd().endsWith('— Your friend')) {
    process.stderr.write(
        'write-the-letter: the letter must end with its sign-off\n',
    );
    process.exit(1);
}

if (LETTER.trim().length === 0 || LETTER.length > MAX_CHARS) {
    process.stderr.write(
        'write-the-letter: the letter is ' + LETTER.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, LETTER, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// letter above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== LETTER) {
    process.stderr.write(
        'write-the-letter: read-back mismatch: entry.txt does not match the letter\n',
    );
    process.exit(1);
}
process.stdout.write(
    'write-the-letter: wrote ' + LETTER.length + ' characters to ' + entryPath + '\n',
);
