# @easyly/design-kit

The four stylesheets and the two Lit parts of Easyly's design library, as one package. `src/kit` and `src/parts` of this repository are symlinks into this folder, so each file exists once.

Install it from git, pinned by commit:

```
"@easyly/design-kit": "git+https://github.com/ThePandoraBox/easyly-design.git#<40-hex commit>&path:/packages/design-kit"
```

The exports are `./kit/base.css`, `./kit/fonts.css`, `./kit/print.css`, `./kit/tokens.css`, `./parts/em-screen.ts` and `./parts/icons.ts`. The parts are TypeScript source: the consumer's bundler compiles them. `lit` is a peer dependency.

`contract/0.1.0/manifest.json` lists every other file of this folder by its path in the folder, with its sha256. After a change to any file here, update its entry last.
