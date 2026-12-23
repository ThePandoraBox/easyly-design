# EvidenceLadder
The five rungs a venture climbs, in order: Built, Running, Validated, Paid, Scaled. Each rung shows its own truth label.

- Markup: `<ol class="ez-ladder"><li class="ez-rung is-reached"><h4>Built</h4><p>…</p><span class="ez-truth ez-truth-verified">Verified</span></li>…</ol>`. Numerals come from a CSS counter.
- `.is-reached` (green border) only when the rung is verified. `.is-current` marks the rung being worked on.
- It is a real sequence, so it is numbered. Never skip a rung or reorder them.
