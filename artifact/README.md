Easyly makes software for smaller-city businesses that run on phone calls, paper slips and WhatsApp. This system looks and works like the book those businesses already trust: the **bahi khata**, a red cloth ledger with white stitching and plain handmade paper inside. A screen is one sheet of that paper. It is full of entries, easy to scan, and quick to fill in.

## Principles

1. **The page is one sheet.** Lines are separated by a rule, never by a box. No cards, no floating panels, no gradients.
2. **Two sides.** Money has two directions, so it is shown on two facing sides with a total at the foot. That is what the Khata part is for.
3. **More entries, less furniture.** A desktop screen should show at least seven entries without scrolling. No number appears twice on one screen.
4. **Ask little.** A form asks for at most five things. Everything else has a default, written out in one FoldedLine.
5. **One red action.** Red cloth is the cover and red fill is the one thing to do next. If two buttons are red, neither is.
6. **The machine proposes, a person confirms.** A sentence becomes a Draft first. Nothing is saved without a human yes, and anything the app did not understand says so.
7. **Evidence before polish.** A number that is not measured says so. Sample screens say they are samples.

## Content fundamentals

- **Say it the way the owner says it.** लेना, देना, पर्ची, सौदा, दलाली. Not receivables, invoice entity or transaction.
- **Plain, second person, sentence case.** No emoji, no exclamation marks.
- **Separate the steps of an outcome.** "A booking is not attendance. A handoff is not a sale. An invoice is not cash." Label each on its own.
- **Refused words:** "trusted", "conversations", prices, partner names and the suite promise. No "AI-powered", "magic", "revolutionary" or "seamless".
- **Hindi first, then English.** Numbers use Indian grouping: ₹4,12,181.
- **No invented people or proof.** No customer logos, testimonials, certifications or counts until a register carries them.
- **Never name or picture a model.** No robots, sparkles or chat bubbles.

## Colour

- Three inks and one cloth. `ink` writes everything. `lena` (indigo) is money to receive. `dena` (red ink) is money to pay. `cloth` is the cover.
- `act` is a fill for the one action, with `on` as its text. `wait` marks what is late or missing, always with a word.
- **No green and no yellow.** They were the old look, and together they were too loud for a page this full.
- `paper` is the page and `card` is a slip lying on it. Both are warm greys of undyed paper, not cream or gold.
- Night keeps the same idea: dark paper, light ink. The cover stays red.

## Texture

- **Paper fibre** (`--fibre`) sits under every `paper` and `card` surface. It is felt more than seen. If a person notices the pattern, it is too strong.
- **Fold creases.** A traditional bahi is not printed with lines; the page is folded and the creases become the columns. The page area carries eight faint creases for the same reason.
- **Weave** (`--weave`) sits under every `cloth` surface, with a **white running stitch** near the edge.
- **Double red margin** separates two sides or two areas. A **single ink rule** goes under a heading and a **double ink rule** under a final total.
- Texture never goes behind small text on cloth without `on` or `onmut`, and wireframes switch all of it off.

## Type

- **Tiro Devanagari Hindi** is the title face: the shop's name, headings and the one large amount. One weight only; never make it bold.
- **Mukta** does everything else. Figures are tabular so columns line up.
- Nothing is smaller than 12.5px. People can raise the whole app to 112% or 126%.
- Both faces are open-licensed. This page loads them from Google Fonts; production should host the files itself.

## Layout and density

- A ledger line is 40px on a desktop and at least 44px on a phone. The page margin is 16px, or 12px on a phone.
- Order on every home screen: cover, numbers, entries with the detail beside them, the four jobs, the sentence line.
- On a phone the detail goes below the entries. Number columns fold under the name instead of scrolling sideways.
- Corners are 2px or 4px. The only shadow belongs to something lying on top of the page.

## Iconography

- Simple line icons, only beside a word. Labels, numbers and headings carry no icon.

## Logo

- `assets/Mark/easyly-mark-bahi.svg` is the same E as before, recoloured in stitch white on cloth red. It is a **proposal** until the founder approves it.
- `easyly-mark.svg` and the files in `assets/Logos/` are the older lime and green versions.

## Using the parts

- Load `tokens.css`, then `components/bundle.css`, and put parts inside an element with class `em`. Set `data-theme` to `light` or `dark`.
- `components/bundle.js` is optional. It sets `window.Easyly`, whose functions return the markup for each part. Pass anything a person typed through `Easyly.esc` first.
- Add class `wire` to the same element to get the wireframe of any screen.
- The live examples are the Easyly trade demos (mandi agent, cloth broker, dental clinic). They use this same stylesheet.

## Earlier versions

- Version 3, the evidence ledger in forest green and lime, is kept whole in `archived/v3-evidence-ledger/`. Its truth labels, evidence ladder, run log and receipt have not been redrawn in this version.
- Version 1 is in `archived/v1-warm-editorial/`.
