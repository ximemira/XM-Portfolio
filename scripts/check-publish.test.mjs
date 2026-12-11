import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { checkFiles } from './check-publish.mjs';

let root;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'publish-guard-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function put(rel, content = 'x') {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content);
  return rel;
}

describe('check-publish', () => {
  it('passes ordinary source files', () => {
    const files = [put('src/pages/index.astro', '<h1>Hi</h1>'), put('docs/rules/style.md', '# Style')];
    expect(checkFiles(files, { root }).errors).toEqual([]);
  });

  it.each([
    ['_private/peak/findings.md', 'private folder'],
    ['src/content/case-studies/peak/inbox/shot.png', 'inbox'],
    ['src/content/case-studies/peak/brief.md', 'brief'],
    ['docs/source-material/deck.pdf', 'source material'],
    ['docs/reviews/home-2026.md', 'review log'],
    ['backup.zip', 'zip'],
    ['.env', 'env file'],
    ['notes/deck.pdf', 'PDF outside public/'],
  ])('blocks %s (%s)', (path) => {
    const { errors } = checkFiles([put(path)], { root });
    expect(errors.length).toBeGreaterThan(0);
  });

  it('allows the case-study brief template and PDFs under public/', () => {
    const files = [put('src/content/case-studies/_template/brief.md'), put('public/cv.pdf'), put('.env.example')];
    expect(checkFiles(files, { root }).errors).toEqual([]);
  });

  it('fails images over 5 MB and warns over 1 MB', () => {
    const big = put('src/assets/big.png', Buffer.alloc(6 * 1024 * 1024));
    const mid = put('src/assets/mid.png', Buffer.alloc(2 * 1024 * 1024, 1));
    const result = checkFiles([big, mid], { root });
    expect(result.errors.join()).toMatch(/big\.png/);
    expect(result.warnings.join()).toMatch(/mid\.png/);
  });

  it('flags secrets in text files', () => {
    const file = put('src/pages/x.astro', 'const t = "ghp_' + 'a'.repeat(36) + '"');
    expect(checkFiles([file], { root }).errors.join()).toMatch(/GitHub token/);
  });

  it('blocks gated content in plaintext', () => {
    const file = put('src/content/case-studies/peak/index.mdx', '---\nvisibility: gated\n---\nSecret findings');
    expect(checkFiles([file], { root }).errors.join()).toMatch(/gated/);
  });

  it('warns about duplicate large files', () => {
    const data = Buffer.alloc(200 * 1024, 7);
    const files = [put('a/one.gif', data), put('b/two.gif', data)];
    expect(checkFiles(files, { root }).warnings.join()).toMatch(/duplicate/);
  });

  it('ignores deleted files', () => {
    expect(checkFiles(['src/gone.ts'], { root }).errors).toEqual([]);
  });
});
