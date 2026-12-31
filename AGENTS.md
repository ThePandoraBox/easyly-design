# AGENTS.md

Guidance for an agent or a person working in easyly-design: Easyly's design library, Storybook 11 with web components (Lit), and the mandi sample kit as its first content.

## Layout

- `src/screens/<id>.stories.ts` is one story file per kit screen: `title: 'Screens/<id>'`, one export `Default`, a `play` function with `expect`.
- `packages/design-kit/` is the package `@easyly/design-kit`: the files of `src/kit` and `src/parts` live there, and those two paths are symlinks into it. A changed file there takes a new sha256 in its `contract/<version>/manifest.json`.
- `packages/design-kit/worker/` and `exports.json` are the library `design-kit`, which serves the two v0.1.2 design files. `worker/design-files.mjs` is made by `node scripts/design-files.mjs` and never edited by hand.
- `packages/design-kit/bahi/` is the ledger look, one file per part. Its `css/`, `tokens.css` and `all.css` are made from `artifact/` by `node scripts/bahi.mjs` and never edited by hand; a part that `artifact/components/bundle.js` draws must draw the same markup in `parts/`. The one-form page (`parts/form-page.ts`) has no counterpart there; its CSS is the `form-page` module of `artifact/components/bundle.css`, and a later design export must keep that block. The script ends `bahi/tokens.css` with the dark values for a device set to dark when the root has no `data-theme`. It also writes, after each part's own dark rule, a copy for such a device, and ends `css/base.css` with `color-scheme`; it stops on a `data-theme` selector of a form it does not know.
- `src/paper-table/` holds two stories of a paper table with long made-up figures and words, from `src/fixtures/paper-table.sample.ts`.
- `packages/design-kit/bahi/parts/form-parts.ts` (a form, a sentence, a fieldset, a list) and `parts/handoff-page.ts` (the sign-in redirect document) have no counterpart in the artifact either; the form parts' CSS is also in the `form-page` module.
- `src/bahi/` holds one story per ledger part, drawn in a shadow root (`frame.ts`) in both themes (`form-page` and `form-parts` in light only: a document holds one `main`), and `cases.ts`, the arguments the markup check uses. `device.stories.ts` has no `data-theme`; its dark pictures are in `snapshots/dark/`, and `scripts/shots.ts` compares its parts' computed values on a light and a dark device and in print.
- `src/parts/` holds the Lit parts. A part takes every string as an argument and imports no fixture.
- `src/parts/j3-*.ts` are the eight journey 3 parts (voucher, ledger, accounts and banks) and `j3-common.ts`, their shared helper. They draw `data` with words looked up in `wording`, and do no maths and no formatting. They look a word up by its key, and draw the key when `wording` has none.
- `src/admin/admin-shell.stories.ts` shows the admin layout, `src/parts/admin-shell.ts`: a function that returns a whole page as text, without Lit. The story draws that page's body and style in a shadow root.
- `src/parts/admin-{fields,table-view,list-view,record-reader}.ts` draw a table's rows for an admin page, as text and with no script; their stylesheet is `src/kit/admin-data.css`, their stories are in `src/admin/`, drawn in `src/admin/frame.ts`.
- `src/journey3/<id>.stories.ts` is one story per journey 3 part: `title: 'Journey3/<id>'`, one export `Default`.
- `src/fixtures/` holds the fixtures, among them `data.sample.ts` for the kit's screens, `journey3.sample.ts` for the journey 3 parts and `admin-data.sample.ts` for the admin data parts: made-up data, figures fixed in them, a `provenance:` line in their first lines.
- `src/kit/` holds the kit's stylesheets (`tokens.css` is interim; DSN2 replaces it) and `fonts.css`, which names Noto Sans Devanagari and Gurmukhi (SIL OFL-1.1) by family; the fonts are installed on the runner by `scripts/fonts.mjs` and are never committed.
- `.storybook/preview.ts` switches the accessibility test to `error` for every story. A story file never changes it.
- `snapshots/` holds the committed screenshots `<storyId>__<view>.png`, view `desktop`, `phone` or `print`. They are made on the CI runner only.
- `scripts/` holds `fonts.mjs` (the runner font install), `shots.ts` (the screenshots; in the phone view it also fails on a `.doc` or `.tbl` table that splits a figure or word or runs it out of its cell), `kinds.mjs` (the test-kinds count), `canary.mjs` (the breakage proof), `bahi.mjs` (the split of the artifact and its check), `design-files.mjs` (the generator and check of the library's two files) and `kit-install.mjs` (a clean consumer install of the package).
- `.github/workflows/pr.yml` is the pull-request check. The commands below are the ones it runs.

## Commands

Run from the repository root, in this order:

- Install: `pnpm install --frozen-lockfile --ignore-scripts`, then once `pnpm exec playwright install chromium` for the browser
- Fonts (downloads the two pinned Noto fonts into the user font folder, checks sha256 and licence text): `pnpm run fonts`
- Bahi (the ledger look's files match `artifact/`): `pnpm run bahi`. After a new artifact export run `node scripts/bahi.mjs`, then update the manifest
- Design files (the library `design-kit` answers the v0.1.2 bytes): `pnpm run design-files`
- Build: `pnpm run build`
- Test (interaction and accessibility, every story): `pnpm run test`
- Screenshots (compare with `snapshots/`, after the build): `pnpm run screenshots`
- Kinds (every story has all three kinds of test, after the build): `pnpm run kinds`
- Kit install (a clean consumer installs the committed HEAD of `packages/design-kit` and resolves every export): `node scripts/kit-install.mjs "$PWD"`
- Canary (the tests fail on three breakages and pass untouched): `pnpm run canary`

## Rules

- Do not make or update snapshots on your own machine; the runner's fonts and rendering are the reference. A new or changed screen takes its snapshots from the CI run's artifact.
- No money maths, sentence reading, tokens file belongs here, and no font file (ttf, otf, ttc, woff, woff2) is tracked, and nothing of 262144 bytes or more outside `snapshots/` and `pnpm-lock.yaml` (ruling M "RULED DSN1 fonts A", msg_7916989b798e). A screen takes its figures from the fixture.
- Data is made up. No real name, number, address or port in any file.
- Add no dependency with a licence outside MIT, Apache-2.0, ISC, BSD-2-Clause, BSD-3-Clause, 0BSD. An expression joined by ` OR ` passes when every arm is on that list (so `MIT OR Apache-2.0` passes; `(MIT OR GPL-3.0-only)`, an ` AND ` expression and `UNKNOWN` do not). Exceptions, each for the named package only: `axe-core` (MPL-2.0); `@speed-highlight/core` (CC0-1.0, runner/CI only, decisions.log line 7607); `@img/sharp-libvips-*` (LGPL-3.0-or-later, runner/CI only, unmodified, prebuilt, dynamically loaded, decisions.log line 7522). A runner/CI-only package is never in `src/`, the built Storybook or the Worker bundle, never vendored or patched. Ask before adding any other.

## Changes

Open a pull request to `main`. The job `check` must pass.
