Easyly makes software for smaller-city businesses that run on phone calls, paper slips and WhatsApp. The software proposes and a person decides. This system is built for that. It shows three things on every surface: **what the machine did**, **what a person has to decide**, and **how proven each claim is**. Its palette is the portfolio's forest and paper with one lime signal. The type has two voices: sans for people, mono for the machine.

## Principles

1. **Evidence before polish.** Every number, outcome and claim carries a truth label: `Verified`, `Proposed`, `Simulation`, `Not verified` or `Refused`. A metric with no measurement says "Not measured". It never shows a placeholder figure.
2. **The machine proposes, a person confirms.** Agent output arrives as a Proposal, with what it read, what it would change, and Confirm, Edit and Reject. Nothing is applied without a human yes, and the UI never implies otherwise.
3. **Show the sources.** An answer lists the files and messages it was read from as Source chips. If there are none, it says so.
4. **One lime action per view.** Full lime (`signal`) is the one action that needs the person now: Confirm on a proposal, or the page's single call to action. States that point at it (Proposed, a waiting step, a proposal header) use the lime *wash* (`signal-quiet`). If two things are full lime, neither is.
5. **Green is earned.** `brand` green marks things that are proven: Verified, a reached rung, a confirmed entry. It is not decoration.
6. **Model-agnostic.** Never name or picture a model, and never use chat bubbles or sparkle glyphs. The product is the business memory, not the model ("Replace the model. Keep the business memory.").

## Content fundamentals

- **Say only what something released can do.** Copy needs an approved wording before it ships. Approved today: "Keep client enquiries and permission evidence together." and "Ask to be part of the first agency cohort."
- **Refused words:** "trusted" (an endorsement claim), "conversations" (the product sends nothing), prices, partner names, and the suite promise. No "AI-powered", "magic", "revolutionary" or "seamless".
- **Separate the steps of an outcome.** "A booking is not attendance. A handoff is not a sale. An invoice is not cash." Label each on its own.
- **Plain, second person, sentence case.** Headings may be full sentences with a full stop. Eyebrows and labels are short noun phrases, set uppercase by CSS in the mono voice ("THE SEQUENCE", "AGENT PROPOSAL").
- **No emoji, no exclamation marks.**
- **Languages:** Hindi first, then English. Marathi and Punjabi are possible next. Consent text is shown and stored in the language it was given in, and a field shows that language with `.ez-lang`. Brand names stay in Latin script.
- **No invented people or proof.** No customer logos, testimonials, certifications, uptime or city counts until a register carries them. The founder is named as the accountable voice, with no invented portrait or biography.

## Color

- **Paper** (light) and **Deep** (dark) use the same token names. `canvas` is the page, `surface` holds objects, `surface-alt` tints a section or a receipt.
- Text comes in three steps: `ink`, `ink-soft` and `ink-faint`. All of them pass 4.5:1 on every ground in both themes.
- `brand` covers links, eyebrows and Verified. `brand-deep` is the deep band, with `on-brand-deep` text.
- `signal` (lime) is only ever a **fill**, with `signal-ink` text. As text or a line on paper it is invisible (1.05:1). On Deep it may also be text.
- `amber` with `on-amber` covers Simulation and pending: `on-amber` is only ever painted on the amber fill. For amber text straight on the page, use `pending-text`. `danger` with `danger-quiet` covers Refused and failed. A state always has its word as well as its colour.
- `focus` is the only orange. It is a 2px ring with a 3px offset on everything focusable.
- `rule` is a decorative hairline. `rule-strong` is for borders that mean something (inputs, the outline button, the "Not verified" dash, step rings). It holds 3.5:1 or better on every ground in both themes.
- **One system for every app.** There are no per-app skins. Agriculture, Factory, Education and every future vertical render in Paper and Deep. A vertical is told apart by its name and content, never by its own palette.

## Type

- **IBM Plex Sans** is the human voice: display, headings and body. Display is set at 600 with tight tracking: `display-1` (one per page), `display-2`, `heading-3`, `heading-4`. `body` is 16px / 1.6 with a 66ch `measure`.
- **IBM Plex Mono** is the machine voice: `label`, `source` and `data`. Use it for eyebrows, truth labels, run ids, timestamps, file names and ledger entries. If the system recorded or proposed it, set it in mono. Things people name, like table columns, metric labels and notice headings, stay in sans. Mono everywhere would stop meaning "machine".
- **Scripts:** the stack falls through to IBM Plex Sans Devanagari for Hindi and Marathi and to Noto Sans Gujarati for Gujarati. Do not shrink Indic text; it keeps the Latin size.
- Numbers are always tabular. A `metric` is 3.5rem / 600. Unmeasured slots drop to `heading-4` size in `ink-faint`.
- **Shipping fonts:** all three families are OFL-licensed. The platform's security policy allows `font-src 'self'`, so production self-hosts the woff2 files. This artifact loads them from Google Fonts for previews only.

## Layout and spacing

- Space comes from a 4px scale, `space-1` to `space-9`. Use `gap` between siblings. The page gutter is never under `space-4` (16px).
- `.ez-wrap` caps width at `wrap-max` (1240px). `.ez-section` pads by `space-8` on a phone and `space-9` on desktop.
- Pages alternate paper, `.ez-band-alt` (the evidence and simulation rooms) and `.ez-band-deep` (architecture, the founder, the footer). A deep band **declares its own palette**, so whatever sits inside it renders correctly in either theme. `.ez-band-signal` is a thin lime strip for one sentence, such as the sequence: "Use it ourselves. Prove one outcome. Replicate responsibly."
- Design for a phone first. Every grid auto-fits and stacks to one column at about 400px. Tap targets are 44px tall, or 40px for the small button inside dense panels.
- In a grid of cards, make exactly one `.ez-card-lead`. When every card weighs the same, the grid says nothing.

## Shape, borders and elevation

- `radius-sm` (6px) for controls and chips, `radius-md` (10px) for cards, `radius-lg` (16px) for panels. The mark is 16 on 64, the same ratio.
- Hairlines separate. `shadow-overlay` is the only shadow, and it is for dialogs and popovers only.
- No gradients, no glows, no coloured left-border cards.

## Motion

- `duration-fast` (140ms) for hover and press, `duration-base` (240ms) for a state change, with `ease`.
- The one ambient animation is `.ez-live`, the dot on a run that is in progress. `.ez-reveal` brings content in once.
- **The finished state is the resting state.** Nothing sets `opacity: 0` outside a keyframe, so `prefers-reduced-motion` turns every animation off with one rule and the page stays fully visible.
- `[hidden]` always wins (`display: none !important`), because components set `display` and would otherwise un-hide a control.

## Iconography

- There is **no icon set**. State is carried by words plus small CSS shapes in the truth labels: a filled dot (Verified), a ring (Proposed), a diamond (Simulation), a dashed ring (Not verified), a bar (Refused). Steps are carried by mono numerals.
- No sparkle, robot, brain or chat-bubble glyphs.

## Logo

- The mark is a geometric **E** in `signal` lime on a forest square with rx 16 on 64 (`assets/Mark/easyly-mark.svg`). `.ez-mark` renders the same path as a CSS mask, so it follows the tokens.
- The name is set in type beside it, in lowercase **easyly** at 700 with "NETWORK" in mono below. There is no separate wordmark file.
- The older warm marks in `assets/Logos/` belong to version 1 and the platform shell. They stay until the shell migrates.

## Using the components

- Components are CSS: load `tokens.css`, then `components/bundle.css`, and write the markup each component's guide shows.
- `components/bundle.js` is optional and needs no framework. It sets `window.Easyly`, which lists every component's classes and has five builders that keep the rules for you: `TruthLabel`, `Button`, `Source`, `Metric` (shows "Not measured" when there is no value) and `Proposal` (lists its sources or says it has none). Each returns a plain DOM element and sets text safely. Types are in `components/index.d.ts`.

## What this version keeps from version 1

Version 3 is version 2 (the portfolio palette, the evidence and agent layer) merged with the rules from the warm-editorial system that earned their place:

- Hairlines instead of shadows, and one heavier card per grid.
- Bands that declare their own palette.
- The finished state is the resting state, and `[hidden]` always wins.
- State is not brand: failure is `danger`, never the accent.
- Fills put a token, never literal white, in the foreground.
- Write the way an owner would say it, and claim only what the code does.

What it drops: the serif display, the burnt-sienna accent and the per-app skins. Version 1 is kept whole in `archived/v1-warm-editorial/`. The platform shell still renders it until the apps migrate, which is separate work.
