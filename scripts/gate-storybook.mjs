#!/usr/bin/env node
// Soft gate for the published Storybook: encrypts its entry page (storybook-static/index.html) with a
// password, so a visitor sees a password prompt first. This is a courtesy lock, NOT security:
// iframe.html and the assets stay readable to anyone who types their URL, and the component source
// is in the public repo anyway. Never put anything confidential in a story.
//   STORYBOOK_PASSWORD=... node scripts/gate-storybook.mjs
// The password comes from the environment (a GitHub Actions secret in CI) and is never committed.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'storybook-static';
const password = process.env.STORYBOOK_PASSWORD;

if (!password) {
  console.error('gate-storybook: STORYBOOK_PASSWORD is not set. Refusing to continue, so an ungated Storybook is never published.');
  process.exit(1);
}
if (!existsSync(join(dir, 'index.html'))) {
  console.error(`gate-storybook: ${dir}/index.html not found. Run npm run build-storybook first.`);
  process.exit(1);
}

// Ask search engines not to index either page.
for (const file of ['index.html', 'iframe.html']) {
  const path = join(dir, file);
  if (!existsSync(path)) continue;
  const html = readFileSync(path, 'utf8');
  if (!html.includes('name="robots"')) {
    writeFileSync(path, html.replace('<head>', '<head><meta name="robots" content="noindex,nofollow">'));
  }
}

execFileSync(
  'npx',
  ['staticrypt', join(dir, 'index.html'), '--config', 'false', '--short', '--remember', '30', '-d', dir, '--template-title', 'Design system', '--template-instructions', 'Component catalogue. Enter the password you were given.'],
  { stdio: 'inherit', env: { ...process.env, STATICRYPT_PASSWORD: password } },
);
rmSync('.staticrypt.json', { force: true });
console.log(`gate-storybook: ${dir}/index.html is now password protected.`);
