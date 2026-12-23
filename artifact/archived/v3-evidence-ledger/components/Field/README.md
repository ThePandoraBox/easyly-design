# Field
A labelled control. `.ez-field` wraps the label, the control, `.ez-help` and `.ez-error`. Use `.ez-input` for a control outside a label.

- Markup: `<label class="ez-field">Phone number<input type="tel" inputmode="tel"><span class="ez-help">…</span></label>`. Add `.is-invalid` and an `.ez-error` that says how to fix it.
- Collect a phone number, not an email, where the product only has a phone channel.
- Consent text shows its language with `.ez-lang` inside a `.ez-label` span and is stored in that language.
- Minimum 44px tall and 16px text, so phones do not zoom.
