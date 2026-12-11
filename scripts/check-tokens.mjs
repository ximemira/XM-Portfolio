#!/usr/bin/env node
// Fails when styles bypass the token system.
//  1. A raw colour (hex, rgb(), hsl()) appears anywhere under src/ outside src/styles/tokens/.
//  2. var(--x) is used but --x is never defined (a typo or a deleted token).
// Run via `npm run lint`. Plain Node, no dependencies.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = process.cwd();
const SRC = join(ROOT, 'src');
const TOKENS_DIR = join('src', 'styles', 'tokens') + sep;
const SCANNED = /\.(css|tsx|ts|astro|mdx)$/;

const HEX = /(?<![\w&/"'=-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;
const FUNC = /\b(?:rgb|rgba|hsl|hsla)\(/g;
const VAR_USE = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
// Matches `--x:` in CSS and `'--x':` in a TSX style object (custom properties set from code).
const VAR_DEF = /(?:^|[\s;{,'"])(--[a-zA-Z0-9_-]+)['"]?\s*:/g;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (SCANNED.test(name)) out.push(full);
  }
  return out;
}

const files = walk(SRC);
const defined = new Set();
const used = [];
const problems = [];

for (const file of files) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, 'utf8');
  const inTokens = rel.startsWith(TOKENS_DIR);
  const isTest = /\.test\.(ts|tsx)$/.test(rel); // tests may assert on colour strings

  for (const m of text.matchAll(VAR_DEF)) defined.add(m[1]);

  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(VAR_USE)) used.push({ name: m[1], rel, line: i + 1 });
    if (inTokens || isTest) return;
    if (/^\s*(\/\/|\/\*|\*)/.test(line)) return; // comments may mention colours
    // Anchors and ids are not colours.
    if (/\b(?:href|id|for|to)=/.test(line)) return;
    if (HEX.test(line) || FUNC.test(line)) {
      problems.push(`${rel}:${i + 1}  raw colour outside src/styles/tokens/ (use a --color-* token)`);
    }
    HEX.lastIndex = 0;
    FUNC.lastIndex = 0;
  });
}

for (const u of used) {
  if (!defined.has(u.name)) problems.push(`${u.rel}:${u.line}  var(${u.name}) is not defined anywhere`);
}

if (problems.length) {
  console.error(`check-tokens: ${problems.length} problem(s)\n` + problems.map((p) => '  ' + p).join('\n'));
  process.exit(1);
}
console.log(`check-tokens: ok (${files.length} files, ${defined.size} custom properties defined)`);
