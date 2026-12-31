# @easyly/design-kit

The stylesheets, the two Lit parts of the sample kit, the eight journey 3 parts, the admin layout and the admin data parts of Easyly's design library, as one package. `src/kit` and `src/parts` of this repository are symlinks into this folder, so each file exists once.

Install it from git, pinned by commit:

```
"@easyly/design-kit": "git+https://github.com/ThePandoraBox/easyly-design.git#<40-hex commit>&path:/packages/design-kit"
```

The `exports` map in `package.json` lists every path you can import. The parts are TypeScript source: the consumer's bundler compiles them. `lit` is a peer dependency.

`bahi/` holds the ledger look (design system version 4), one file per part:

- `bahi/tokens.css`: the light and dark values. Load it first. With no `data-theme` on the document root, the values follow the device's light or dark setting on screen; `data-theme="light"` or `"dark"` chooses, on the root or an inner element. The parts' own dark rules and native controls (`color-scheme`, set by `css/base.css`) follow in the same way; print does not take the device's dark. In your own shadow root, replace `:root:where(:not([data-theme]))` with `:host(:where(:not([data-theme])))`, then `:root` with `:host`; to stop the device choosing there, set `data-theme` on the shadow host as well as on the element that holds the parts.
- `bahi/css/<part>.css`: the part's stylesheet. `bahi/css/index.css` loads all of them in the order that must be kept.
- `bahi/all.css`: `tokens.css` and every part in one file, for a page that serves one stylesheet. It replaces the two above.
- `bahi/parts/<part>.ts`: functions that return a part's markup. `bahi/index.ts` gives all of them.

The CSS files are made from `artifact/` by `node scripts/bahi.mjs`; edit the artifact, not these. `kit/` and `bahi/` use the same class names, so a page loads one or the other.

`parts/j3-<name>.ts` holds the journey 3 parts, one Lit element `em-j3-<name>` per file: `voucher-dialog`, `voucher-paper`, `ledger`, `ledger-paper`, `accounts`, `accounts-paper`, `bank-tiles` and `banks-settings`. Each takes two properties:

- `data`: what to show, in the type its file gives (`J3LedgerData` for `j3-ledger`). Money, dates and signs arrive as text, ready to show. The part does no maths and no formatting.
- `wording`: a plain object from key to word. A key it does not hold is drawn as the key. Of a particulars line's `params`, only the values of `kind` and `mode` are looked up; every other value is drawn as given. A part's own labels have keys that start with its file name, like `j3-ledger-totals`.

They only show: they raise no events and hold no form fields. They draw unstyled unless the four `kit/` stylesheets are loaded and a parent element has the class `em`.

`em-j3-ledger-paper` must be a direct child of the element with class `em`: it scrolls a long ledger itself, inside the height that element gives it.

`parts/admin-shell.ts` is the admin layout: `adminShell({ title, nav, current, inner, tokensHref })` returns a whole HTML page as text, for a server to send. It draws one fixed navigation (`<nav data-easyly-admin-nav>`) and one `<main>`, needs no `lit` and holds no script.

- `title`: the page's title and its one `h1`. `nav`: the entries, each an `href` and a `text`; give every admin page the same list. `current`: the `href` of the entry the page belongs to.
- `inner`: the page's own markup, drawn unescaped inside `<main>`. Escape every value a person can type before it goes in. It holds no `h1`, `nav` or `main`.
- `tokensHref`: where you serve `kit/tokens.css`. Left out, it is `/design-kit/kit/tokens.css`. The page loads no other stylesheet; do not load `kit/base.css` on it.
- An `href` in `nav` that is not a path of your own site throws.

`parts/admin-table-view.ts`, `parts/admin-list-view.ts` and `parts/admin-record-reader.ts` draw the rows of any table on an admin page. Each is a function that returns a fragment as text, for the `inner` of `adminShell` or any page of your own. They need no `lit`, hold no script, and read no data: you give them fields and rows. Link `kit/tokens.css` and `kit/admin-data.css` on the page (a `<link rel="stylesheet">` may stand in `inner`) and give a parent element the class `em`.

- One list of `AdminField` describes a table once, for all three. Values arrive as text, ready to show; `null` is a value the row does not have. A row that leaves a field's key out is an error, in a form too; only the form that adds takes a row without it. A `masked` field is a secret: give it `true` or `false`, it throws on text.
- `adminTableView(args)`: one page of rows, with sorting, a search box and page links. They are links and a form back to `href`; read the address with `askFrom(query, fields, pageSize)`, and let your database sort, search and count. A row's first field links to its record.
- `adminListView(args)`: things to open, in groups: the list of tables, or a table's rows on a phone.
- `adminRecordReader(args)`: one row, whole, in one `mode`: `read`, `edit`, `add` or `remove`. The last three post a plain form to `action`, with your `hidden` values (the page's one-time value, the row's version). Leave `editHref` or `removeHref` out for a person who can't do it.
- A link not drawn stops nobody. The server that takes a post checks who sends it, its one-time value, the row's version and every value again, and takes only the fields that are `writable`.
- Every string is escaped here: pass them raw. An address that is not a path of your own site throws.

`worker/entry.mjs` is the library `design-kit` for a composed Worker, and `exports.json` says what it asks for. It serves two public files, byte for byte as tag v0.1.2 has them, with `content-type: text/css; charset=utf-8` and `cache-control: public, max-age=300`:

- `/design/v0.1.2/tokens.css`
- `/design/v0.1.2/components/bundle.css`

It needs no binding, secret or sign-in. `worker/design-files.mjs` holds the two texts and is made by `node scripts/design-files.mjs`; do not edit it.

What a consumer must know:

- Type checking the parts needs `allowImportingTsExtensions` on and `noImplicitOverride` off.
- The `bahi` parts escape these themselves, so pass them raw: the values of `data-` attributes (`values`, `d`), the `value` and `placeholder` of `FormLine`, the option values of `FormSelect` (pass its selected `value` raw too), the field arguments of `FormLine` and `FormSelect`, the `type`, `name` and `value` of `Button`, both arguments of `HiddenField`, all of `RadioLine`, the `href` of `LinkButton`, the `title` of `FormPage`, and the words of `OrLine` and `ErrorLine`. Every other argument goes in unescaped, labels, ids, option texts and the names in a data object included: give any of those a person can type to `esc` first.
- `FormPage({ title, inner })` draws the one-form page and brings its own element with class `em`; `inner` is trusted markup. A field posts only when `FormLine` or `FormSelect` is given its last argument, which holds its `name`. `LinkButton` throws on an `href` that is not a path of the same site.
- `Form`, `TextLine`, `Fieldset` and `ListBlock` (`bahi/parts/form-parts.ts`) escape every string, so pass them raw; only `inner` is trusted markup. `Form` takes `GET` or `POST` and a path of the same site. A `TextLine` link takes a path of the same site, or with `external` an `https:` or `mailto:` address. A data key holds lower-case letters, digits and hyphens and starts with a letter. Anything else throws.
- `HandoffPage(landing)` (`bahi/parts/handoff-page.ts`, not in `bahi/index.ts`) returns a whole document that goes on to `landing`. It escapes `landing` but does not check where it points: pass only a path of your own site.
- `body`, `sheet` and `extra` of `em-screen` are trusted markup, drawn unescaped. Escape every value a person can type before it goes in.
- `kit/print.css` is global: on paper it hides everything outside `.doc` and `.tbl`. Load it only where a kit paper is printed.
- Up to 640px wide on screen, `kit/print.css` draws each row of a `.doc` table of four or more columns as a grid, in two or three columns. Every row needs one cell per column: a `colspan` is ignored there. A `.doc` inside `em-j3-accounts-paper`, `em-j3-ledger-paper` or `em-j3-voucher-paper` is excluded: those papers lay their own rows out.
- Up to 640px wide on screen, `kit/base.css` draws each row of a `.tbl` table of four or more columns as a grid. Every row needs one cell per column: a `colspan` is ignored there.
- `kit/fonts.css` holds no font. Supply Noto Sans Devanagari and Noto Sans Gurmukhi yourself.

`contract/0.8.0/manifest.json` lists every other file of this folder by its path in the folder, with its sha256. After a change to any file here, update its entry last.
