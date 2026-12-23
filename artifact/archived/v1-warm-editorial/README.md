Easyly is warm and editorial: ivory paper, near-black ink, one burnt-sienna accent, a serif for display and hairlines instead of shadows. Each rule here answers a choice the source made against a specific default. Warm instead of cool, bands instead of gradients, a serif instead of a heavy sans, one accent instead of three. Follow the reason as well as the value.

## Content fundamentals

- **Write the way an owner would say it, not the way the system is built.** "You read one page every morning, not forty messages." Not "daily digest delivery".
- **Sentence case everywhere.** Headings end with a full stop when they are a sentence: "The record writes itself." Eyebrows are the exception: short noun phrases, set uppercase by CSS ("Three Operational Truths", "Start a Pilot", "Your data").
- **Second person for the reader, the product name for the product.** "Your team will not learn new software. They do not have to."
- **Claims are only what the code does.** The vertical copy names the exact 5% weighbridge threshold and says "AI-parsed", never "perfect". Use figures you can defend in place of a logo wall you have not earned (`.figures`).
- **No emoji, no exclamation marks, no hype words.** Calm, specific and plain.
- **Three languages ship:** English at `/`, Hindi at `/hi`, Gujarati at `/gu`. Layouts must hold Devanagari and Gujarati line lengths. Brand words such as "WhatsApp" stay in Latin script inside them.

## Color

- `canvas` is the page and `ink` is the text. Pure white and pure black are both refused. `canvas` is warm paper (#faf8f4), and every neutral leans warm to match it.
- Text goes in three weights only: `ink` (headings, body), `ink-soft` (ledes, card copy, labels), `ink-faint` (fine print). In dark, keep `ink-faint` off `surface-alt` (4.38:1).
- `surface` lifts a card one step off `canvas`. `surface-alt` marks the one heavier object: the lead card, the output panel, a note.
- **One accent.** `accent` covers eyebrows, links, focus, step numerals and the hot state. `accent-quiet` is its wash: selection, button hover, focus halo. Never introduce a second hue.
- **State is not brand.** Failure is `danger` and success is `success`. Never use `accent` for an error, and never use two shades of one hue for success and failure.
- On `ink` or `danger` fills the foreground is `canvas`, never a literal white, so the pair holds in both themes.
- **Light and dark carry identical token names.** Working surfaces follow the viewer's theme. Marketing bands commit: `.band` always declares the light palette and `.band-dark` always declares the dark one, whatever the viewer's setting.

## Type

- **Display is serif at weight 400**: `display-1`, `display-2`, `figure`, `lede`, `mark`, `ask`, letter-spacing -0.02em, `text-wrap: balance`. A heavy sans at display size is what this category does by default; do not use one.
- **Text is the system sans**: `body` at 16px / 1.62 with paragraphs capped at `measure` (66ch). `heading-3` (600) is the only sans heading.
- **Mono is for labels**: `eyebrow` above every section heading, `cite`, `label`. It is the one place the system looks technical.
- **No web fonts.** The production CSP allows `font-src 'self' data:`, so the stacks are the choice: `ui-serif` resolves to New York on Apple devices and to a transitional serif elsewhere. There are no font files to load.
- Headings use fluid `clamp()` sizes. The type tokens record the top of each clamp, and each style's usage note gives the full clamp.

## Layout and spacing

- Build pages from **full-bleed bands**. Alternate `.band` (ivory) with `.band-dark` (near-black): a band change marks a change of subject. Inside each band, use `.wrap` (max `wrap-max`) then `.section`.
- Use both columns. `.hero-grid` and `.split` put the argument on the left and the evidence on the right. Both stack below about 900px.
- Grids auto-fit: `.grid` at 238px minimum with `gap-grid`, `.pillars` at 224px and `.steps` at 240px with `gap-steps`.
- Separate sibling items with a top hairline (`rule-strong`), as a printed page does: `.figure`, `.pillar` and `.step` all open with one.

## Borders, radius and elevation

- **Elevation is a hairline, never a shadow.** Cards and tiles take a 1px `rule` border. Hover moves to `rule-strong` and lifts a link card 2px.
- `radius` (10px) for objects, `radius-control` (4px) for buttons and inputs, `radius-tag` (3px) for chips. `radius-pill` is for status pills only, never buttons.
- **One heavier card per grid** (`.card-lead`). When every card weighs the same, the grid says nothing.

## Motion

- Use one curve, `ease`. Hovers take .25–.3s. Content rises in with the `rise` keyframe (13px, .85s), and below the fold it is tied to scroll with `animation-timeline: view()`.
- **The finished state is the resting state.** Nothing sets `opacity: 0` outside a keyframe, so `prefers-reduced-motion: reduce` turns off every animation with one rule and the page stays fully visible.
- Restraint is the effect: one sheen every 7s across the primary button, a breathing `.dot`, and the pipeline pulse. Nothing else moves.

## Focus and states

- Focus: `outline: 2px solid accent`, 3px offset. Inputs swap the outline for an `accent` border plus a 3px `accent-quiet` halo.
- `[hidden]` always wins (`display: none !important`), because `.btn` sets `display` and once un-hid a "Stop recording" button.

## Iconography and imagery

- There is **no icon set**, and the source uses no icons or emoji. Status is carried by words, pills and tags (`.pill`, `.urgency`), and structure by hairlines and numerals.
- Diagrams are inline SVG whose every stroke and fill is a token class (`.dg-*` in the stylesheet), so one figure is correct in both themes.
- No screenshots or stock photography. The product's shape is shown as a token-built mock (`.pane`).

## Logos

- The mark is a serif capital **E** in `canvas` on an `ink` square with a 4px `accent` bar across the top (`favicon.svg`, `icon.png`). Its three colours are exactly light `ink`, `accent` and `canvas`.
- **There is no wordmark.** In running UI the name is set as text in `mark` (serif, 1.28rem).
- `og.png` is the social card: eyebrow, serif headline, lede and domain on `canvas`, with an accent-to-paper bar across the top.

## Skins: Agriculture and Factory

- The **Agriculture (as built)** and **Factory (as built)** themes record what those apps render today, mapped onto this system's token names. They exist so a migration can be compared side by side. They are not targets.
- **Agriculture** has no token system. Its values are the most-used inline literals: grey text on white, `#b00020` for errors, `#0a7d2c` for success. It has no accent, so `accent` inherits Light. Its `ink-faint` (#999999) fails contrast at 2.85:1.
- **Factory** is the stock shadcn/ui slate palette from `apps/factory/styles/globals.css`, light only (it declares a dark mode with no values), plus its link blue `#2563eb` as the accent.
- Neither app has a dark mode, so both themes are light.
