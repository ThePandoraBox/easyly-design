// Proves the story tests can fail. Works on a copy of the checkout: the untouched copy must pass, and each of three breakages must fail.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'canary-'));
fs.cpSync('.', copy, { recursive: true, verbatimSymlinks: true, filter: (src) => !/(^|\/)(\.git|storybook-static|test-results)$/.test(src) });

const run = (args) => spawnSync('pnpm', args, { cwd: copy, stdio: 'inherit' }).status === 0;
const tests = () => run(['exec', 'vitest', 'run']);
const visual = () => run(['run', 'build']) && run(['run', 'screenshots']);

const edit = (file, change) => {
  const target = path.join(copy, file);
  const before = fs.readFileSync(target, 'utf8');
  const after = change(before);
  if (after === before) throw new Error('canary: the breakage changed nothing in ' + file);
  fs.writeFileSync(target, after);
  return () => fs.writeFileSync(target, before);
};

const failures = [];
const expectPass = (name, ok) => { console.log('canary', name, ok ? 'passed as it should' : 'FAILED but should pass'); if (!ok) failures.push(name); };
const expectFail = (name, ok) => { console.log('canary', name, ok ? 'PASSED but should fail' : 'failed as it should'); if (ok) failures.push(name); };

const stop = () => { fs.rmSync(copy, { recursive: true, force: true }); console.error('canary failed:', failures.join('; ')); process.exit(1); };

expectPass('untouched, interaction and accessibility', tests());
if (failures.length) stop();
expectPass('untouched, visual', visual());
if (failures.length) stop();

let undo = edit('src/parts/em-screen.ts', (s) => s.replace("html`<div class=\"em\"", "html`<img src=\"missing.png\"><div class=\"em\""));
expectFail('image without alternative text', tests());
undo();

undo = edit('src/screens/shell.stories.ts', (s) => s.replace('play: async ({ canvasElement }) => {', "play: async ({ canvasElement }) => {\n    throw new Error('canary');"));
expectFail('throwing play function', tests());
undo();

undo = edit('src/parts/em-screen.ts', (s) => s.replace('<div class="em"', '<div style="filter: invert(1)" class="em"'));
expectFail('changed render', visual());
undo();

if (failures.length) stop();
fs.rmSync(copy, { recursive: true, force: true });
console.log('canary: every kind of test fails on its breakage and passes untouched');
