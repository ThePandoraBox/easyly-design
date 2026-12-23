# @easyly/design-kit

The four stylesheets and the two Lit parts of Easyly's design library, as one package. `src/kit` and `src/parts` of this repository are symlinks into this folder, so each file exists once.

Install it from git, pinned by commit:

```
"@easyly/design-kit": "git+https://github.com/ThePandoraBox/easyly-design.git#<40-hex commit>&path:/packages/design-kit"
```

The exports are `./kit/base.css`, `./kit/fonts.css`, `./kit/print.css`, `./kit/tokens.css`, `./parts/em-screen.ts` and `./parts/icons.ts`. The parts are TypeScript source: the consumer's bundler compiles them. `lit` is a peer dependency.

`bahi/` holds the ledger look (design system version 4), one file per part:

- `bahi/tokens.css`: the light and dark values. Load it first.
- `bahi/css/<part>.css`: the part's stylesheet. `bahi/css/index.css` loads all of them in the order that must be kept.
- `bahi/parts/<part>.ts`: functions that return a part's markup. `bahi/index.ts` gives all of them.

The CSS files are made from `artifact/` by `node scripts/bahi.mjs`; edit the artifact, not these. `kit/` and `bahi/` use the same class names, so a page loads one or the other.

What a consumer must know:

- Type checking the parts needs `allowImportingTsExtensions` on and `noImplicitOverride` off.
- The `bahi` parts put their arguments in unescaped. Give every value a person can type to `esc` first.
- `body`, `sheet` and `extra` of `em-screen` are trusted markup, drawn unescaped. Escape every value a person can type before it goes in.
- `kit/print.css` is global: on paper it hides everything outside `.doc` and `.tbl`. Load it only where a kit paper is printed.
- `kit/fonts.css` holds no font. Supply Noto Sans Devanagari and Noto Sans Gurmukhi yourself.

`contract/0.1.0/manifest.json` lists every other file of this folder by its path in the folder, with its sha256. After a change to any file here, update its entry last.
