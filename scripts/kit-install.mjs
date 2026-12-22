// Proves a clean consumer can install @easyly/design-kit from git and resolve every export. Run: node scripts/kit-install.mjs "$PWD"
// It installs the committed HEAD of the checkout, pinned as a consumer pins it, into a temporary folder with a store of its own.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const FOLDER = 'packages/design-kit';

// The names in the import and re-export lines of a part and in the @import lines of a stylesheet.
const importsOf = (text) => [...text.matchAll(/^\s*(?:@?import|export)\s+(?:[^'";]*?\sfrom\s+|url\(\s*)?['"]([^'"]+)['"]/gm)].map((m) => m[1]);
const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;
const inside = (file, dir) => file.startsWith(dir + path.sep);

function check(root, temp) {
  const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const pkg = readJson(FOLDER + '/package.json');
  const head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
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
    for (const name of importsOf(bytes.toString('utf8'))) {
      if (name.startsWith('.')) {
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
