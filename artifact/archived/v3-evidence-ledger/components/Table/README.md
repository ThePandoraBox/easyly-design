# Table
A dense, scannable record: sans heads (column names are for people), hairline rows, mono right-aligned numbers, and a truth label per row where a row is a claim.

- Markup: `<div class="ez-table-wrap"><table class="ez-table"><caption>…</caption>…</table></div>`. The wrap scrolls sideways on a phone instead of the page.
- Verdicts (GO, HOLD, KILL) are plain mono text. Truth labels say how proven a row is, which is a different question.
- Use `td.ez-num` for figures. A cell with no measurement says "Not measured", never 0 or a dash.
