# Button
Actions. `.ez-btn` (outline), `.ez-btn-primary` (ink fill), `.ez-btn-signal` (lime: the one action that needs the person now), `.ez-btn-danger`, `.ez-btn-quiet` (a link-weight action) and `.ez-btn-sm`.

- Markup: `<button class="ez-btn ez-btn-signal">Confirm</button>` or an `<a>`. The consumer supplies the label and handler. Group buttons in `.ez-actions`.
- **One `.ez-btn-signal` per view.** Use it for Confirm on a Proposal, or the single call to action on a page ("Ask to be part of the first agency cohort").
- Labels are verbs in sentence case that say exactly what happens: "Confirm handoff", not "OK".
- `.ez-btn-primary` inverts per theme (ink on paper, paper on deep), so it never disappears on a deep band.
- Minimum 44px tall. Disabled uses `disabled` or `aria-disabled="true"`, never colour alone.
