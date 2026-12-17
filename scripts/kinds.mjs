// The three test kinds of every story, counted. Exit 1 unless the counts agree. Run after the build: node scripts/kinds.mjs [built-folder]
import fs from 'node:fs';
import path from 'node:path';

const built = process.argv[2] ?? 'storybook-static';
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

const sources = walk('src').filter((p) => p.endsWith('.stories.ts')).sort();
const blocks = sources.flatMap((p) => fs.readFileSync(p, 'utf8').split(/^(?=export const [A-Z])/m).slice(1));
const stories = blocks.length;
const play = blocks.filter((b) => /^\s+play:[\s\S]*expect\(/m.test(b)).length;
const a11y = blocks.filter((b) => b.includes('a11y')).length;
const dead = blocks.filter((b) => /if \(false\)|&& false|expect\((true|false)\)/.test(b)).length;
const entries = JSON.parse(fs.readFileSync(path.join(built, 'index.json'), 'utf8')).entries;
const ids = new Set(Object.keys(entries).filter((k) => entries[k].type === 'story'));
const visual = new Set(fs.readdirSync('snapshots').filter((f) => f.endsWith('__desktop.png')).map((f) => f.split('__')[0]));
const preview = fs.readFileSync('.storybook/preview.ts', 'utf8');
const globalOk = preview.includes('a11y') && /test: *['"]error['"]/.test(preview) && !/test: *['"](todo|off)['"]|manual: *true/.test(preview);
const sameSet = ids.size === visual.size && [...ids].every((i) => visual.has(i));

console.log('stories', stories, 'index', ids.size, 'play', play, 'a11y', a11y, 'dead', dead, 'visual', visual.size, 'global', globalOk);
const ok = stories > 0 && stories === ids.size && stories === play && sameSet && a11y === 0 && dead === 0 && globalOk;
if (!ok) console.error('story-kinds: a story lacks a visual, accessibility or interaction test');
process.exit(ok ? 0 : 1);
