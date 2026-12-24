# Band
Full-width sections that change the ground: `.ez-band-alt` (tinted, for evidence and simulations), `.ez-band-deep` (forest, for architecture, the founder and the footer) and `.ez-band-signal` (a thin lime strip for one sentence).

- Markup: `<section class="ez-band-deep"><div class="ez-wrap ez-section">…</div></section>`.
- `.ez-band-deep` **declares** the Deep palette itself instead of inheriting the viewer's theme, so every component inside it (buttons, fields, labels) renders correctly in light and dark. Its eyebrow turns lime.
- The lime strip already spends the page's signal, so buttons in a deep band are `.ez-btn-primary` or `.ez-btn`, not `.ez-btn-signal`.
- Use `.ez-band-signal` at most once per page, holding `.ez-sequence`.
