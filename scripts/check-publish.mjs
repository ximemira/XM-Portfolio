#!/usr/bin/env node
// Leak guard. Refuses to publish private material to the public repository.
//   node scripts/check-publish.mjs            checks every file git would add (changed + untracked, not ignored)
// Also imported by scripts/publish.mjs.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MB = 1024 * 1024;
export const LIMITS = { warnBytes: 1 * MB, failBytes: 5 * MB, duplicateMinBytes: 100 * 1024 };

/** Paths that must never be committed (tier 3, private). `public/` PDFs are the one allowed exception. */
const FORBIDDEN_PATH = [
  [/(^|\/)_private\//, 'is under _private/ (NDA plaintext and client material)'],
  [/(^|\/)_archive\//, 'is under _archive/ (old exports)'],
  [/(^|\/)inbox\//, 'is in an inbox/ folder (raw screenshots)'],
  [/(^|\/)src\/content\/case-studies\/(?!_template\/)[^/]+\/brief\.md$/, 'is a case-study brief.md (working answers, may contain NDA detail)'],
  [/(^|\/)docs\/source-material\//, 'is source material (PDFs and context drafts)'],
  [/(^|\/)docs\/reviews\//, 'is a review log'],
  [/\.zip$/i, 'is a zip archive'],
  [/(^|\/)\.env(\.|$)(?!example)/, 'is an environment file'],
  [/(^|\/)\.claude\/settings\.local\.json$/, 'is local Claude settings'],
];
const PDF = /\.pdf$/i;
const PUBLIC_PDF = /^public\//;

const SECRET_PATTERNS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
  [/\bghp_[A-Za-z0-9]{36}\b/, 'a GitHub token'],
  [/\bgithub_pat_[A-Za-z0-9_]{50,}\b/, 'a GitHub token'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'an AWS access key'],
  [/\bsk-[A-Za-z0-9_-]{32,}\b/, 'an API key'],
  [/\bGATED_PASSPHRASE\s*[=:]\s*\S{4,}/, 'the gated-content passphrase'],
];
const TEXT_FILE = /\.(md|mdx|astro|tsx?|jsx?|mjs|json|css|html|yml|yaml|txt|svg)$/i;
const GATED_FRONTMATTER = /^visibility:\s*gated\s*$/m;

/**
 * @param {string[]} files repo-relative paths about to be published
 * @param {{ root?: string }} [options]
 * @returns {{ errors: string[], warnings: string[] }}
 */
export function checkFiles(files, { root = process.cwd() } = {}) {
  const errors = [];
  const warnings = [];
  const hashes = new Map();

  for (const file of files) {
    const norm = file.split('\\').join('/');
    for (const [re, why] of FORBIDDEN_PATH) {
      if (re.test(norm)) errors.push(`${norm}: ${why}`);
    }
    if (PDF.test(norm) && !PUBLIC_PDF.test(norm)) errors.push(`${norm}: is a PDF outside public/ (source PDFs stay private)`);

    const abs = join(root, norm);
    if (!existsSync(abs) || !statSync(abs).isFile()) continue; // deleted files are fine
    const { size } = statSync(abs);
    if (size > LIMITS.failBytes) errors.push(`${norm}: ${(size / MB).toFixed(1)} MB exceeds the ${LIMITS.failBytes / MB} MB limit (optimise it)`);
    else if (size > LIMITS.warnBytes) warnings.push(`${norm}: ${(size / MB).toFixed(1)} MB is large (consider WebP/MP4)`);

    const buf = readFileSync(abs);
    if (size >= LIMITS.duplicateMinBytes) {
      const h = createHash('sha1').update(buf).digest('hex');
      if (hashes.has(h)) warnings.push(`${norm}: identical to ${hashes.get(h)} (duplicate file)`);
      else hashes.set(h, norm);
    }

    if (TEXT_FILE.test(norm)) {
      const text = buf.toString('utf8');
      for (const [re, what] of SECRET_PATTERNS) if (re.test(text)) errors.push(`${norm}: contains ${what}`);
      if (/^src\/content\/.*\.mdx?$/.test(norm) && GATED_FRONTMATTER.test(text)) {
        errors.push(`${norm}: has "visibility: gated" in plaintext; gated content belongs in _private/ and is committed only encrypted`);
      }
    }
  }
  return { errors, warnings };
}

/** Files git would add: modified, deleted, and untracked, excluding anything ignored. */
export function candidateFiles(cwd = process.cwd()) {
  const out = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { cwd, encoding: 'utf8' });
  const files = [];
  const entries = out.split('\0').filter(Boolean);
  for (let i = 0; i < entries.length; i++) {
    const status = entries[i].slice(0, 2);
    files.push(entries[i].slice(3));
    if (status[0] === 'R' || status[0] === 'C') i++; // rename: the next entry is the old path
  }
  return files;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = candidateFiles();
  const { errors, warnings } = checkFiles(files);
  for (const w of warnings) console.warn(`warn  ${w}`);
  if (errors.length) {
    console.error(`check-publish: BLOCKED (${errors.length})\n` + errors.map((e) => `  ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(`check-publish: ok (${files.length} file(s) checked, ${warnings.length} warning(s))`);
}
