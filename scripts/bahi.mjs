// Splits the design artifact's one stylesheet into a file per part, under packages/design-kit/bahi/css. artifact/ is the one source; no file written here is edited by hand.
// Run: node scripts/bahi.mjs writes the files; node scripts/bahi.mjs --check fails when a file, or a part's markup, differs from the artifact.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SOURCE = 'artifact/components/bundle.css';
const OUT = 'packages/design-kit/bahi';
const CONTEXT = 60; // HARDCODED: characters of CSS quoted in a parse error; source: this script's own choice
const LANGS = ['hi', 'en']; // HARDCODED: the languages of the parts; source: setLanguage in artifact/components/bundle.js

// The files in load order. A part owns every rule whose first class is on its list; the order keeps later files stronger.
const MODULES = [
  ['textures', 'The paper fibre and the khadi weave.', ''],
  ['base', 'Text size, tap size, faces, money colours and what every part shares.', 'em ic hint lena dena warnc'],
  ['cloth-header', 'The red cover with its white running stitch.', 'top logo firm seg tbtn'],
  ['page', 'The open book: facing leaves, headings, plain lines and detail.', 'split pane chat msgs det dh big sec le rate dotc grid3 tile empty card'],
  ['single-column', 'The calm page for the other side of a trade.', 'solo hero h5 rgrid rt'],
  ['message', 'What was said, and the line to say more.', 'mu ma av bub comp rbtn fine bubwa voice wave'],
  ['numbers', 'The ruled strip of figures.', 'kpis kpi'],
  ['ledger-line', 'One entry on one ruled line, and its column heads.', 'list row bar lh lr'],
  ['khata', 'Two facing sides with a total at the foot.', 'khata kl kf'],
  ['form-line', 'A label and its answer on one ruled line.', 'ln fld inp fg fg2 fg3 outl ta tal who chips'],
  ['folded-line', 'What is already decided, in one line.', 'more'],
  ['choice', 'A few answers to tap.', 'chip pick sug dir'],
  ['job-button', 'The jobs of a screen, one tap each.', 'dock job'],
  ['button', 'Buttons and text links.', 'btn acts lnk'],
  ['draft', 'What was understood from one sentence.', 'draft kv'],
  ['popup', 'One job on one paper slip.', 'scrim sheet sh sb sf step tabs tools done'],
  ['status', 'A word that says where a thing stands.', 'tag stat'],
  ['note', 'One line that warns or explains.', 'note'],
  ['table', 'A plain ruled table.', 'tbl'],
  ['settings', 'Ticks and the settings page.', 'set snav sw crt cht chl tg'],
  ['guide', 'The guided tour and the short message.', 'tour spot tip toast'],
  ['form-page', 'One form on its own page.', 'fp fp-or fp-err fp-radio tl'],
  ['kit-view', 'The page that lists the parts.', 'kit kb kg kc swt flow fx mod'],
  ['print', 'The printed papers.', 'doc'],
  ['wire', 'The same parts as a wireframe.', 'wire'],
];
const KEYFRAMES = { fade: 'popup', up: 'popup', pop: 'popup', wv: 'message' };

const owner = new Map(MODULES.flatMap(([name, , classes]) => classes.split(' ').filter(Boolean).map((c) => [c, name])));

// A stylesheet as nested rules: { head, body } for a rule, { head, rules } for a media block. Comments are dropped.
function parse(text) {
  const css = text.replace(/\/\*[^]*?\*\//g, '');
  let at = 0;
  const block = () => {
    const rules = [];
    for (;;) {
      const open = css.indexOf('{', at);
      const close = css.indexOf('}', at);
      if (open < 0 || (close >= 0 && close < open)) {
        if (css.slice(at, close < 0 ? undefined : close).trim()) throw new Error('text outside a rule near: ' + css.slice(at, at + CONTEXT));
        at = close < 0 ? css.length : close + 1;
        return rules;
      }
      const head = css.slice(at, open).trim();
      at = open + 1;
      if (head.startsWith('@media')) rules.push({ head, rules: block() });
      else if (head.startsWith('@keyframes')) {
        const from = at;
        block2();
        rules.push({ head, body: css.slice(from, at - 1).trim() });
      } else {
        const end = css.indexOf('}', at);
        rules.push({ head, body: css.slice(at, end).trim() });
        at = end + 1;
      }
    }
  };
  // Past the end of a block whose inside is kept as it is.
  const block2 = () => {
    for (let depth = 1; depth; at++) depth += css[at] === '{' ? 1 : css[at] === '}' ? -1 : 0;
  };
  const rules = block();
  if (css.slice(at).trim()) throw new Error('text after the last rule');
  return rules;
}

// A selector list cut at its outer commas.
function selectors(head) {
  const out = [''];
  let depth = 0;
  for (const c of head) {
    depth += c === '(' ? 1 : c === ')' ? -1 : 0;
    if (c === ',' && !depth) out.push('');
    else out[out.length - 1] += c;
  }
  return out.map((s) => s.trim());
}

function home(selector) {
  const classes = [...selector.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
  if (classes.includes('wire')) return 'wire';
  if (/\bselect option$/.test(selector) && classes.every((c) => c === 'em')) return 'form-line'; // stronger than the option colour of .hero
  // .em only scopes a rule: with a real part after it, that part owns the rule.
  const name = classes.find((c) => c !== 'em') ?? classes[0];
  if (!name) return 'base';
  if (!owner.has(name)) throw new Error('no part owns .' + name + ' (' + selector + '): add it to MODULES');
  return owner.get(name);
}

// A part's own dark rule, made again for a device set to dark with no data-theme chosen. The guards sit in :where(), so the weight stays that of the source rule.
const DARK = '[data-theme=dark]';
const DEVICE = '@media screen and (prefers-color-scheme: dark){';
const ROOT = ':root:where(:not([data-theme]))';
const UNDER = ':where(:not([data-theme],[data-theme] *))';
const SCHEME = `[data-theme=light]{color-scheme:light}\n${DARK}{color-scheme:dark}\n${DEVICE}\n  ${ROOT}{color-scheme:dark}\n}\n`;

function onDevice(selector) {
  const rest = selector.replace(/(^|\s)\[data-theme=dark\]\s+(?=[^\s>+~])/, '$1');
  // Left alone above, the attribute is dropped only from a compound that keeps something else.
  const bare = rest !== selector ? rest : selector.replace(/(?<=[^\s>+~])\[data-theme=dark\]|\[data-theme=dark\](?=[^\s>+~])/, '');
  if (bare === selector || /data-theme/i.test(bare)) throw new Error('unknown data-theme selector: ' + selector);
  const [, last, pseudo] = bare.match(/^(.*?)((?:::[\w-]+|:(?:before|after|first-line|first-letter))*)$/);
  return `${ROOT} ${last}${UNDER}${pseudo}`;
}

// Stops on a data-theme selector this script cannot make a device rule from, before anything is written.
function known(rules, inside = false) {
  for (const rule of rules) {
    if (rule.rules) known(rule.rules, true);
    else if (!rule.head.startsWith('@')) {
      for (const s of selectors(rule.head).filter((x) => /data-theme/i.test(x))) {
        const at = s.indexOf(DARK);
        const open = s.slice(0, at).split('(').length - s.slice(0, at).split(')').length;
        if (inside || at < 0 || open) throw new Error('unknown data-theme selector: ' + s);
        onDevice(s);
      }
    }
  }
}

function device(rule) {
  const dark = rule.rules ? [] : selectors(rule.head).filter((s) => s.includes(DARK));
  return dark.length ? [`${DEVICE}\n  ${dark.map(onDevice).join(',')}{${rule.body}}\n}`] : [];
}

// Puts each rule, cut by selector where parts share it, in the list of the part that owns it.
function share(rules, wrap, into) {
  for (const rule of rules) {
    if (rule.rules) {
      if (rule.head === '@media print') into('print', wrap, rule);
      else share(rule.rules, rule.head, into);
    } else if (rule.head.startsWith('@keyframes')) {
      const name = KEYFRAMES[rule.head.split(/\s+/)[1]];
      if (!name) throw new Error('no part owns ' + rule.head);
      into(name, wrap, rule);
    } else if (rule.head === ':root') into(/--fibre/.test(rule.body) ? 'textures' : 'base', wrap, rule);
    else {
      const parts = new Map();
      for (const s of selectors(rule.head)) parts.set(home(s), [...(parts.get(home(s)) ?? []), s]);
      for (const [name, list] of parts) into(name, wrap, { head: list.join(','), body: rule.body });
    }
  }
}

const print = (rule, pad = '') => (rule.rules ? `${pad}${rule.head}{\n${rule.rules.map((r) => print(r, pad + '  ')).join('\n')}\n${pad}}` : `${pad}${rule.head}{${rule.body}}`);

export function build(source) {
  const lists = new Map(MODULES.map(([name]) => [name, []]));
  const rules = parse(source);
  known(rules);
  share(rules, '', (name, wrap, rule) => lists.get(name).push({ wrap, rule }));
  const files = {};
  const added = []; // the text no artifact rule has: the device rules and color-scheme
  for (const [name, says] of MODULES) {
    const list = lists.get(name);
    if (!list.length) throw new Error('the part ' + name + ' owns no rule');
    let text = `/* ${says} Made by scripts/bahi.mjs from artifact/; do not edit. */\n`;
    for (let i = 0; i < list.length; ) {
      const { wrap } = list[i];
      const run = [];
      for (; i < list.length && list[i].wrap === wrap; i++) {
        const copies = device(list[i].rule);
        added.push(...copies.map((c) => c + '\n'));
        run.push(print(list[i].rule, wrap ? '  ' : ''), ...copies);
      }
      text += wrap ? `${wrap}{\n${run.join('\n')}\n}\n` : run.join('\n') + '\n';
    }
    if (name === 'base') {
      text += SCHEME;
      added.push(SCHEME);
    }
    files[`css/${name}.css`] = text;
  }
  files['css/index.css'] = '/* Every part, in load order. Load tokens.css first. Made by scripts/bahi.mjs. */\n' + MODULES.map(([name]) => `@import "./${name}.css";`).join('\n') + '\n';
  return { files, added };
}

// Every (media, selector, body) of a stylesheet, so nothing can be lost or added by the split.
function atoms(rules, wrap = '') {
  return rules.flatMap((r) => (r.rules ? atoms(r.rules, r.head) : r.head.startsWith('@') ? [`${wrap}|${r.head}|${r.body}`] : selectors(r.head).map((s) => `${wrap}|${s}|${r.body}`)));
}

async function checkMarkup() {
  const sandbox = { window: {}, localStorage: {}, document: {} };
  vm.runInNewContext(fs.readFileSync('artifact/components/bundle.js', 'utf8'), sandbox);
  const theirs = sandbox.window.Easyly;
  const ours = await import(path.resolve(OUT, 'index.ts'));
  const { cases } = await import(path.resolve('src/bahi/cases.ts'));
  const bad = [];
  const covered = new Set(['esc', 'setLanguage']);
  for (const lang of LANGS) {
    theirs.setLanguage(lang);
    ours.setLanguage(lang);
    for (const [name, ...args] of cases) {
      covered.add(name);
      if (theirs[name](...args) !== ours[name](...args)) bad.push(`${name} (${lang}) draws other markup than the artifact`);
    }
  }
  if (theirs.esc(`<a b="c">&'`) !== ours.esc(`<a b="c">&'`)) bad.push('esc differs');
  for (const name of Object.keys(theirs)) if (!(name in ours) || !covered.has(name)) bad.push(`${name} is in the artifact but is not covered here`);
  return { bad, count: cases.length * LANGS.length };
}

// HARDCODED: exit code 1 below means the split or the check failed; source: the Node.js process.exit convention.
const check = process.argv.includes('--check');
const source = fs.readFileSync(SOURCE, 'utf8');
const { files, added } = build(source);
const tokens = fs.readFileSync('artifact/tokens.css', 'utf8');
// A root with no data-theme follows the device; its dark values are the text of the artifact's own dark block.
const dark = tokens.match(/^\[data-theme="dark"\] \{\n([^]*?)\n\}/m);
if (!dark) throw new Error('no [data-theme="dark"] block found in artifact/tokens.css');
files['tokens.css'] = `${tokens}@media screen and (prefers-color-scheme: dark) {\n:root:not([data-theme]) {\n${dark[1]}\n}\n}\n`;
// One file for a page that cannot follow index.css: the values, then every part in its load order.
files['all.css'] = ['tokens.css', ...MODULES.map(([name]) => `css/${name}.css`)].map((name) => files[name]).join('');

const before = atoms(parse(source)).sort();
const split = added.reduce((text, extra) => text.replace(extra, ''), MODULES.map(([name]) => files[`css/${name}.css`]).join('\n'));
const after = atoms(parse(split)).sort();
if (before.join('\n') !== after.join('\n')) {
  console.error('FAIL the split lost or added a rule');
  process.exit(1);
}

if (!check) {
  for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), text);
  console.log('wrote', Object.keys(files).length, 'files,', before.length, 'rules');
} else {
  const bad = Object.entries(files).filter(([name, text]) => !fs.existsSync(path.join(OUT, name)) || fs.readFileSync(path.join(OUT, name), 'utf8') !== text).map(([name]) => `${OUT}/${name} differs from artifact/: run node scripts/bahi.mjs`);
  for (const name of fs.readdirSync(path.join(OUT, 'css'))) if (!(`css/${name}` in files)) bad.push(`${OUT}/css/${name} is not made by this script`);
  const markup = await checkMarkup();
  bad.push(...markup.bad);
  for (const line of bad) console.error('FAIL ' + line);
  if (bad.length) process.exit(1);
  console.log('ok', Object.keys(files).length, 'files,', before.length, 'rules,', markup.count, 'markup cases');
}
