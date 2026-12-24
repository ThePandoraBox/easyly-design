# Proposal
What an agent wants to do, shown before it happens: what it read, what it would change, and Confirm, Edit or Reject.

- Parts: `.ez-proposal` > `.ez-proposal-head` (mono: "AGENT PROPOSAL", run id, time, and a `Proposed` label), `.ez-proposal-body` (an h4 stating the action, `.ez-sources`, and `.ez-change`, a dl of field → new value), and `.ez-proposal-foot` (`.ez-actions`).
- The consumer supplies the action sentence, the sources, the changes and the three handlers.
- Confirm is the view's only `.ez-btn-signal`. The header and the Proposed label use the lime wash, so the eye lands on the decision, not the status. After confirmation, add `.is-confirmed`, swap the label to Verified and show the receipt id.
- Never show a model name or a confidence percentage the system did not measure.
