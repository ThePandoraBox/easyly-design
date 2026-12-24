# Metric
A number with its label, source and truth, or the honest statement that it has not been measured.

- Markup: `<div class="ez-metric"><span class="ez-metric-label">Paying customers</span><span class="ez-metric-value">0</span><span class="ez-truth ez-truth-verified">Verified</span><span class="ez-metric-note">E-012 · measured</span></div>`.
- When there is no measurement, render `<span class="ez-metric-value is-unmeasured">Not measured</span>` and a `Not verified` label. Never show a placeholder, an estimate in the value slot, or a dash.
- The label is a human phrase in sans. The note names the register entry in mono, because the system recorded it.
