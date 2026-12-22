// Proves a clean consumer can install @easyly/design-kit from git and resolve every export. Run: node scripts/kit-install.mjs "$PWD"
// It installs the committed HEAD of the checkout, pinned as a consumer pins it, into a temporary folder with a store of its own.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const FOLDER = 'packages/design-kit';

// The text with comments blanked and every string or unquoted url() replaced by "<index into names>"; template text is dropped, its ${} code kept.
function mask(text, css, unread) {
  // templates: the open braces inside the ${} of each template around this place; parens: for each open one, is it the head of an if or a loop?
  const [names, templates, parens] = [[], [], []];
  let [out, at] = ['', 0];
  const take = (pattern) => {
    const match = text.slice(at).match(pattern);
    at += match?.[0].length ?? 0;
    return match;
  };
  const keep = (name) => `"${names.push(name) - 1}"`;
  const template = () => {
    const end = take(/(?:\\[^]|\$(?!\{)|[^\\`$])*(`|\$\{)/y);
    if (!end) throw unread('a template that does not end');
    if (end[1] === '${') templates.push(0);
    return end[1];
  };
  for (let m; at < text.length; ) {
    if ((m = take(css ? /\/\*[^]*?(?:\*\/|$)/y : /\/\*[^]*?\*\/|\/\/.*/y))) out += /[\n\r]/.test(m[0]) ? '\n' : ' ';
    else if ((m = take(/"((?:\\[^]|[^"\\\n\r])*)"|'((?:\\[^]|[^'\\\n\r])*)'/y))) out += keep(m[1] ?? m[2]);
    else if (css && (m = take(/url\(\s*(?!["'\s])((?:\\[^]|[^\\)])*)\)/iy))) out += `url(${keep(m[1].trim())})`;
    else if (!css && text[at] === '/') {
      const before = out.trimEnd().replace(/(?:(?<=[\w$)\]}"`]\s*)(?:\+\+|--)|(?<=[\w$)\]}"`][^\S\n\r]*)!)$/, '').trimEnd(); // the value before a postfix mark
      const divides = /[\w$)\]}"`\u0080-\uffff]$/.test(before) && !/(?<![\w$.#])(?:return|default|extends|typeof|case|in|of|delete|void|throw|new|else|do|instanceof|yield|await)$/.test(before);
      // After }, a type's > or the word of, or first on a line, a slash may divide or start a regular expression; it matters only when a quote or a comment mark follows.
      if ((/(?:\}|(?<!=)>|(?<![\w$.#])of)$/.test(before) || (divides && /[\n\r]\s*$/.test(out))) && /\/.*(?:["'`]|\/[*/]).*\//y.test(text.slice(at))) throw unread('a slash that may start a regular expression');
      out += !divides && take(/\/(?:\\.|\[(?:\\.|[^\]\\\n\r])*\]|[^/\\[\n\r])+\/\w*/y) ? '0' : text[at++];
    } else {
      const [char] = take(/\\[^]|[^]/y);
      if (/["']/.test(char[0])) throw unread('a string that does not end');
      out += char[1] ? '\\_' : char;
      if (char === '`' && !css) out += template();
      else if (char === '(') parens.push(/(?<![\w$.#])(?:if|while|for|for\s+await|with)\s*\($/.test(out));
      else if (char === ')' && parens.pop()) out += ';'; // a statement starts here, so a slash is a regular expression
      else if (char === '{' && templates.length) templates[templates.length - 1]++;
      else if (char === '}' && templates.length && templates[templates.length - 1]-- === 0) out += (templates.pop(), template());
    }
  }
  return { out, names };
}

// The names a stylesheet or a part imports or re-exports. A form that is not read (a computed name, an escape) is an error, never skipped.
const CSS_IMPORT = /@[\w-]*\\|@import(?![\w-])(?:\s*(?:url\(\s*)?"(\d+)")?/gi;
const JS_IMPORT = /(?<![\w$#]|(?<!\.\.)\.)(?:import(?![\w$]|\s*\.\s*meta(?![\w$])|\s*\??\s*:)|export\s*(?:type\s*)?(?:\*\s*as\s*"\d+"\s*(?=from)|(?=\*|\{[^{}]*\}\s*from(?![\w$]))))(?:\s*\(\s*"(\d+)"\s*(?=[,)])|(?:[^"`;(){}=]|\{[^{}]*\})*"(\d+)")?/g;
function importsOf(key, text, css) {
  const unread = (what) => new Error(`${key} holds a form this script cannot read: ${what}`);
  const { out, names } = mask(text, css, unread);
  if (((w) => text.match(w)?.length !== out.match(w)?.length)(/(?<![\w$])(?:im|ex)port(?![\w$])/g)) throw unread('the word import or export in a comment, a string or a regular expression');
  return [...out.matchAll(css ? CSS_IMPORT : JS_IMPORT)].map((m) => {
    const name = names[m[1] ?? m[2]];
    if (name === undefined || name.includes('\\')) throw unread(`an import: ${out.slice(m.index, m.index + 60).replace(/\s+/g, ' ')}`);
    return name;
  });
}
const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;
const inside = (file, dir) => file.startsWith(dir + path.sep);

function check(root, temp) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
  const head = git('rev-parse', 'HEAD').trim();
  // Read from the commit that is installed, so an uncommitted edit changes neither the exports nor their count.
  const readJson = (file) => JSON.parse(git('show', `${head}:${file}`));
  const pkg = readJson(FOLDER + '/package.json');
  const spec = `git+file://${root}#${head}&path:/${FOLDER}`;
  console.log('spec ' + spec);

  const consumer = path.join(temp, 'consumer');
  fs.mkdirSync(consumer);
  const manifest = { private: true, type: 'module', packageManager: readJson('package.json').packageManager, dependencies: { [pkg.name]: spec } };
  fs.writeFileSync(path.join(consumer, 'package.json'), JSON.stringify(manifest));
  // The installer's own output goes to stderr; stdout holds this script's lines only.
  execFileSync('pnpm', ['install', '--ignore-scripts', '--store-dir', path.join(temp, 'store')], { cwd: consumer, stdio: ['ignore', 2, 2] });

  const keys = Object.keys(pkg.exports);
  if (keys.length === 0) throw new Error('the package has no exports');
  const fromConsumer = createRequire(path.join(consumer, 'index.js'));
  for (const key of keys) {
    const file = fs.realpathSync(fromConsumer.resolve(pkg.name + key.slice(1)));
    if (!inside(file, consumer)) throw new Error(`${key} resolves outside the consumer: ${file}`);
    const bytes = fs.readFileSync(file);
    if (bytes.length === 0 || !bytes.equals(fs.readFileSync(path.join(root, FOLDER, key)))) throw new Error(`${key} is empty or differs from the package folder (HEAD is installed: commit a change first)`);
    const fromFile = createRequire(file);
    const css = key.endsWith('.css'); // its names are relative to the file, with or without ./
    for (const name of importsOf(key, bytes.toString('utf8'), css)) {
      if (css || name.startsWith('.')) {
        const target = path.resolve(path.dirname(file), name);
        if (!isFile(target) || !inside(fs.realpathSync(target), consumer)) throw new Error(`${key} imports ${name}, not installed`);
      } else if (!inside(fs.realpathSync(fromFile.resolve(name)), consumer)) {
        throw new Error(`${key} imports ${name}, which resolves outside the consumer`);
      }
    }
    console.log(`resolved ${key} ${bytes.length}`);
  }
  console.log('ok ' + keys.length);
}

const root = process.argv[2];
if (!root || !path.isAbsolute(root)) {
  console.log('FAIL usage: node scripts/kit-install.mjs <absolute path of the checkout>');
  process.exit(1);
}
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'kit-install-')));
try {
  check(root, temp);
} catch (error) {
  console.log('FAIL ' + String(error.message).split('\n')[0]);
  process.exitCode = 1;
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
