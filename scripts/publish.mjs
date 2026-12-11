#!/usr/bin/env node
// One command to ship an update safely.
//
//   npm run publish                          interactive (the normal case)
//   npm run publish -- --dry-run             run every check and show the summary; change nothing
//   npm run publish -- -m "Add Peak testing" use your own commit message
//   npm run publish -- --full                also build Storybook (after design-system changes)
//   npm run publish -- --pr                  push a branch update/<timestamp> and open a PR (needs `gh`)
//   npm run publish -- --yes                 skip the confirmation question
//   npm run publish -- --wait                follow the GitHub Actions run (needs `gh auth login`)
//
// Stops at the first failure. Never force-pushes, never skips hooks, never stages ignored files.
import { execFileSync, spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import { candidateFiles, checkFiles } from './check-publish.mjs';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (short, long) => {
  const i = args.findIndex((a) => a === short || a === long);
  return i >= 0 ? args[i + 1] : undefined;
};
const DRY = flag('--dry-run');
const YES = flag('--yes');
const PR = flag('--pr');
const FULL = flag('--full');
const WAIT = flag('--wait');
const CUSTOM_MESSAGE = option('-m', '--message');

const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
const step = (n, title) => console.log(`\n[${n}/6] ${title}`);
const fail = (msg) => {
  console.error(`\npublish: stopped. ${msg}`);
  process.exit(1);
};
const run = (cmd, cmdArgs) => {
  const r = spawnSync(cmd, cmdArgs, { stdio: 'inherit' });
  if (r.status !== 0) fail(`\`${cmd} ${cmdArgs.join(' ')}\` failed. Nothing was committed or pushed.`);
};
const has = (cmd) => spawnSync(cmd, ['--version'], { stdio: 'ignore' }).status === 0;

// 1. Pre-flight ---------------------------------------------------------------
step(1, 'Pre-flight');
if (spawnSync('git', ['rev-parse', '--git-dir'], { stdio: 'ignore' }).status !== 0) fail('Not inside a git repository.');
let branch = git('rev-parse', '--abbrev-ref', 'HEAD');
const remoteUrl = (() => {
  try {
    return git('remote', 'get-url', 'origin');
  } catch {
    return '';
  }
})();
if (!remoteUrl) fail('No `origin` remote. Add one: git remote add origin https://github.com/ximemira/XM-Portfolio.git');
if (existsMergeInProgress()) fail('A merge or rebase is in progress. Finish or abort it first.');

function existsMergeInProgress() {
  const dir = git('rev-parse', '--git-dir');
  return ['MERGE_HEAD', 'rebase-merge', 'rebase-apply'].some(
    (f) => spawnSync('test', ['-e', `${dir}/${f}`]).status === 0,
  );
}

if (!DRY) {
  const hasUpstream = spawnSync('git', ['rev-parse', '@{u}'], { stdio: 'ignore' }).status === 0;
  if (hasUpstream) {
    const pull = spawnSync('git', ['pull', '--ff-only'], { stdio: 'inherit' });
    if (pull.status !== 0) fail('Could not fast-forward from the remote. Resolve that first; nothing was overwritten.');
  }
}
console.log(`branch: ${branch}`);
if (branch !== 'main' && !PR) {
  console.log('note: you are not on main. This pushes the branch; the site only deploys from main (merge it, or use a PR).');
}

const files = candidateFiles();
if (files.length === 0) {
  console.log('Nothing to publish: the working tree is clean.');
  process.exit(0);
}

// 2. Leak guard ---------------------------------------------------------------
step(2, 'Leak guard (private material, secrets, oversize files)');
const { errors, warnings } = checkFiles(files);
for (const w of warnings) console.warn(`  warn  ${w}`);
if (errors.length) fail(`The leak guard blocked this publish:\n${errors.map((e) => `  ${e}`).join('\n')}`);
console.log(`  ok (${files.length} file(s) checked)`);

// 3. Quality gates ------------------------------------------------------------
step(3, 'Quality gates (same checks as CI)');
run('npm', ['run', 'check']);
run('npm', ['run', 'build']);
if (FULL) run('npm', ['run', 'build-storybook']);

// 4. Summary ------------------------------------------------------------------
step(4, 'What will be published');
const GROUPS = [
  ['Content', /^src\/content\//],
  ['Pages and layouts', /^src\/(pages|layouts)\//],
  ['Design system', /^src\/(design-system|styles)\//],
  ['Assets', /^(src\/assets|public)\//],
  ['Docs', /^docs\//],
  ['Skills', /^\.claude\//],
  ['Tooling', /^(scripts|\.github|\.storybook)\/|^[^/]+$/],
];
const grouped = new Map();
for (const f of files) {
  const [label] = GROUPS.find(([, re]) => re.test(f)) ?? ['Other'];
  grouped.set(label, [...(grouped.get(label) ?? []), f]);
}
for (const [label, list] of grouped) {
  console.log(`  ${label} (${list.length})`);
  for (const f of list.slice(0, 8)) console.log(`    ${f}`);
  if (list.length > 8) console.log(`    ... and ${list.length - 8} more`);
}

function suggestMessage() {
  const only = (re) => files.every((f) => re.test(f));
  const caseStudy = files.map((f) => f.match(/^src\/content\/case-studies\/([^/_][^/]*)\//)?.[1]).filter(Boolean);
  if (caseStudy.length === files.length && new Set(caseStudy).size === 1) return `content(${caseStudy[0]}): update case study`;
  const components = new Set(files.map((f) => f.match(/^src\/design-system\/[^/]+\/([^/]+)\//)?.[1]).filter(Boolean));
  if (components.size === 1 && files.every((f) => /^src\/design-system\//.test(f))) return `design-system(${[...components][0]}): update`;
  if (only(/^docs\//)) return 'docs: update rules and notes';
  if (only(/^src\/content\//)) return 'content: update copy';
  if (only(/^src\/(pages|layouts)\//)) return 'site: update pages';
  return 'chore: update site';
}
const message = CUSTOM_MESSAGE ?? suggestMessage();
console.log(`\n  commit message: ${message}`);

if (DRY) {
  console.log('\nDry run: nothing was committed or pushed.');
  process.exit(0);
}

// 5. Confirm, commit, push ------------------------------------------------------
step(5, 'Commit and push');
if (!YES) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = (await rl.question(`Publish ${files.length} file(s) to ${branch === 'main' && !PR ? 'main (goes live)' : 'a branch'}? [y/N] `)).trim().toLowerCase();
  rl.close();
  if (answer !== 'y' && answer !== 'yes') {
    console.log('Cancelled. Nothing was committed or pushed.');
    process.exit(0);
  }
}
if (PR && branch === 'main') {
  branch = `update/${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}`;
  git('checkout', '-b', branch);
}
git('add', '-A'); // respects .gitignore; the leak guard already vetted this exact set
const commit = spawnSync('git', ['commit', '-m', message], { stdio: 'inherit' });
if (commit.status !== 0) fail('git commit failed (a hook may have rejected it). Nothing was pushed.');
const push = spawnSync('git', ['push', '-u', 'origin', branch], { stdio: 'inherit' });
if (push.status !== 0) fail('git push failed. Your commit is saved locally; fix the problem and run `git push`.');

// 6. Report -------------------------------------------------------------------
step(6, 'Done');
const repo = remoteUrl.replace(/^git@github\.com:/, 'https://github.com/').replace(/\.git$/, '');
console.log(`  commit: ${git('rev-parse', '--short', 'HEAD')}`);
console.log(`  actions: ${repo}/actions`);
if (branch === 'main') console.log('  live: https://ximemira.github.io/XM-Portfolio/ (a minute or two after the run succeeds)');
if (PR) {
  if (has('gh')) spawnSync('gh', ['pr', 'create', '--fill', '--head', branch], { stdio: 'inherit' });
  else console.log(`  open a PR: ${repo}/pull/new/${branch}`);
}
if (WAIT) {
  if (!has('gh')) console.log('  --wait needs the GitHub CLI (gh).');
  else spawnSync('gh', ['run', 'watch', '--exit-status'], { stdio: 'inherit' });
}
console.log('\nUndo: git revert <sha>, then npm run publish.');
