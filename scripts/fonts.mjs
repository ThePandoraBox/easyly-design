// Fonts check: the vendored Noto files exist and are real fonts, and each has its SIL OFL-1.1 licence text beside it.
import { readFileSync, statSync } from 'node:fs';

const DIR = new URL('../src/kit/fonts/', import.meta.url);
const TTF_MAGIC = '00010000'; // HARDCODED: sfnt version of a TrueType font file, source: OpenType spec, "sfnt version"
const MIN_BYTES = 10_000; // HARDCODED: a font with a full script is larger; a truncated or empty download is not
const NEEDLES = ['SIL OPEN FONT LICENSE Version 1.1', 'Noto Project Authors'];
const FONTS = ['NotoSansDevanagari', 'NotoSansGurmukhi'];

let failed = false;
for (const name of FONTS) {
  const font = new URL(`${name}-wght.ttf`, DIR);
  const licence = new URL(`OFL-${name}.txt`, DIR);
  try {
    const head = readFileSync(font).subarray(0, 4).toString('hex');
    if (head !== TTF_MAGIC || statSync(font).size < MIN_BYTES) throw new Error(`${name}-wght.ttf is not a complete TrueType font`);
    const text = readFileSync(licence, 'utf8');
    for (const needle of NEEDLES) if (!text.includes(needle)) throw new Error(`OFL-${name}.txt lacks "${needle}"`);
    console.log(`ok ${name}: font ${statSync(font).size} bytes, licence text present`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${name}: ${error.message}`);
  }
}
process.exit(failed ? 1 : 0);
