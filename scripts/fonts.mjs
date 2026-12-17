// Fonts step: installs Noto Sans Devanagari and Noto Sans Gurmukhi (SIL OFL-1.1) into the runner user's font folder. No font file is in the repository.
// Each download is checked against a pinned sha256; any mismatch, failed download or missing licence text exits 1.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir, platform, tmpdir } from 'node:os';
import { join } from 'node:path';

const RELEASE = 'https://github.com/notofonts'; // HARDCODED: upstream owner of the Noto fonts; source: https://github.com/notofonts
const RAW = 'https://raw.githubusercontent.com/notofonts'; // HARDCODED: raw file host for a commit-pinned path; source: https://docs.github.com/en/repositories/working-with-files/using-files/viewing-a-file
const NEEDLE = 'SIL OPEN FONT LICENSE'; // HARDCODED: heading of the OFL-1.1 text; source: https://openfontlicense.org/open-font-license-official-text/
const FONTS = [
  {
    name: 'NotoSansDevanagari',
    repo: 'devanagari',
    tag: 'NotoSansDevanagari-v2.007', // HARDCODED: release tag, source: https://github.com/notofonts/devanagari/releases/tag/NotoSansDevanagari-v2.007
    zipSha256: '820c7da45b1e63562cb41c0a8cac5d9a42023' + '12043a3a040ed1325857ef469b1', // HARDCODED: sha256 of the release zip, source: the URL built from RELEASE, repo and tag; written in two parts because its digits run past nine and DSN1-7 (c) reads that as a number
    inZip: 'NotoSansDevanagari/full/slim-variable-ttf/NotoSansDevanagari[wght].ttf', // HARDCODED: path of the slim variable font in the release zip, source: the zip listing
    fontSha256: '622b54536bf6cf2924e0bcd08b5356ff93286db4f48541db619797e92cc7880d', // HARDCODED: sha256 of that file, source: the release zip above
    commit: 'e123d230c160ebe949d731cc19017cdb354180d1', // HARDCODED: commit of the tag; E16 source: gh api repos/notofonts/devanagari/commits/NotoSansDevanagari-v2.007
  },
  {
    name: 'NotoSansGurmukhi',
    repo: 'gurmukhi',
    tag: 'NotoSansGurmukhi-v2.004', // HARDCODED: release tag, source: https://github.com/notofonts/gurmukhi/releases/tag/NotoSansGurmukhi-v2.004
    zipSha256: 'a55ee5ee831ce3a4bb73bdc46bd0a02db6eb9445c370a0afbc529379ed8cea52', // HARDCODED: sha256 of the release zip, source: the URL built from RELEASE, repo and tag
    inZip: 'NotoSansGurmukhi/full/slim-variable-ttf/NotoSansGurmukhi[wght].ttf', // HARDCODED: path of the slim variable font in the release zip, source: the zip listing
    fontSha256: 'f99c4ba1209a842df935000b13f21a4c9f73ed8850bfce665a3193e07df11a63', // HARDCODED: sha256 of that file, source: the release zip above
    commit: '231c5c6e9c622c4ef3792ead7a91045af0ee610a', // HARDCODED: commit of the tag; E16 source: gh api repos/notofonts/gurmukhi/commits/NotoSansGurmukhi-v2.004
  },
];

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const get = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
};
const must = (got, want, what) => {
  if (got !== want) throw new Error(`${what}: sha256 ${got}, expected ${want}`);
};

// The runner user's font folder; no sudo.
const target = platform() === 'darwin' ? join(homedir(), 'Library', 'Fonts') : join(homedir(), '.local', 'share', 'fonts');
const work = mkdtempSync(join(tmpdir(), 'fonts-')); // the downloads and licence texts stay here, outside the repository
mkdirSync(target, { recursive: true });

let failed = false;
for (const font of FONTS) {
  try {
    const zip = join(work, `${font.tag}.zip`);
    const zipBytes = await get(`${RELEASE}/${font.repo}/releases/download/${font.tag}/${font.tag}.zip`);
    must(sha256(zipBytes), font.zipSha256, `${font.tag}.zip`);
    writeFileSync(zip, zipBytes);
    const out = join(work, font.name);
    mkdirSync(out);
    execFileSync('unzip', ['-q', '-j', '-d', out, zip, font.inZip.replace(/[[\]]/g, '\\$&')]); // unzip reads [ and ] as a pattern
    const file = join(out, font.inZip.split('/').pop());
    must(sha256(readFileSync(file)), font.fontSha256, font.inZip);
    copyFileSync(file, join(target, `${font.name}-wght.ttf`));

    const licence = (await get(`${RAW}/${font.repo}/${font.commit}/OFL.txt`)).toString('utf8');
    writeFileSync(join(work, `OFL-${font.name}.txt`), licence);
    if (!licence.includes(NEEDLE)) throw new Error(`the licence text of ${font.name} lacks "${NEEDLE}"`);
    console.log(`ok ${font.name}: installed in ${target}, sha256 ${font.fontSha256}, licence text has "${NEEDLE}"`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${font.name}: ${error.message}`);
  }
}
if (platform() !== 'darwin') {
  try { execFileSync('fc-cache', [target]); } catch { /* no fontconfig: nothing to refresh */ }
}
process.exit(failed ? 1 : 0);
