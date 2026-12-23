# Receipt
A ledger entry after something happened: the entry id, who confirmed it, when, and what changed.

- Markup: `.ez-receipt` > `.ez-receipt-top` (mono entry id and a truth label) and a `dl` of rows. Use `dd.ez-mono` for ids and hashes.
- Ledger entries are never edited. A correction is a new receipt that names the one it supersedes.
- Simulated receipts carry `Simulation` and say so in the title, including in any download.
