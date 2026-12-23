/* @ds-bundle: {"format":4,"namespace":"Easyly","components":[{"name":"Button"},{"name":"TruthLabel"},{"name":"EvidenceLadder"},{"name":"Proposal"},{"name":"Source"},{"name":"Answer"},{"name":"Receipt"},{"name":"RunLog"},{"name":"Metric"},{"name":"Card"},{"name":"Tile"},{"name":"Field"},{"name":"Notice"},{"name":"Divider"},{"name":"Band"},{"name":"Header"},{"name":"Table"}]} */
/* Easyly v3. The components are CSS (bundle.css); this script needs no framework.
   It names each component's classes and offers small DOM builders for the pieces that carry rules:
   a truth label always has its word, a metric with no value says "Not measured", Confirm is the only signal button.
   Text goes in through textContent, never as HTML. */
(function () {
  "use strict";
  var TRUTH = { verified: "Verified", proposed: "Proposed", simulation: "Simulation", unverified: "Not verified", refused: "Refused" };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }

  function TruthLabel(p) {
    p = p || {};
    var state = TRUTH[p.state] ? p.state : "unverified";
    return el("span", "ez-truth ez-truth-" + state, p.label || TRUTH[state]);
  }

  function Button(p) {
    p = p || {};
    var variant = p.variant ? " ez-btn-" + p.variant : "";
    var b = el(p.href ? "a" : "button", "ez-btn" + variant + (p.size === "sm" ? " ez-btn-sm" : ""), p.label);
    if (p.href) b.href = p.href; else b.type = "button";
    if (p.disabled) { b.setAttribute("aria-disabled", "true"); if (!p.href) b.disabled = true; }
    if (typeof p.onClick === "function") b.addEventListener("click", p.onClick);
    return b;
  }

  function Source(p) {
    p = p || {};
    var s = el(p.href ? "a" : "span", "ez-source");
    if (p.href) s.href = p.href;
    s.appendChild(el("b", null, p.name));
    if (p.detail) s.appendChild(document.createTextNode(" · " + p.detail));
    return s;
  }

  function Metric(p) {
    p = p || {};
    var m = el("div", "ez-metric");
    m.appendChild(el("span", "ez-metric-label", p.label));
    var measured = p.value !== undefined && p.value !== null && p.value !== "";
    m.appendChild(el("span", "ez-metric-value" + (measured ? "" : " is-unmeasured"), measured ? p.value : "Not measured"));
    m.appendChild(TruthLabel({ state: measured ? p.state : (p.state === "simulation" ? "simulation" : "unverified") }));
    if (p.note) m.appendChild(el("span", "ez-metric-note", p.note));
    return m;
  }

  function Proposal(p) {
    p = p || {};
    var a = el("article", "ez-proposal");
    var head = el("div", "ez-proposal-head");
    head.appendChild(el("span", null, "AGENT PROPOSAL" + (p.run ? " · " + p.run : "") + (p.at ? " · " + p.at : "")));
    head.appendChild(TruthLabel({ state: "proposed" }));
    a.appendChild(head);
    var body = el("div", "ez-proposal-body");
    body.appendChild(el("h4", null, p.action));
    var src = el("div", "ez-sources");
    (p.sources || []).forEach(function (s) { src.appendChild(Source(s)); });
    if (!(p.sources || []).length) src.appendChild(el("span", "ez-fine", "No sources: this proposal is not grounded"));
    body.appendChild(src);
    var dl = el("dl", "ez-change");
    (p.changes || []).forEach(function (c) { var r = el("div"); r.appendChild(el("dt", null, c.field)); r.appendChild(el("dd", null, c.value)); dl.appendChild(r); });
    body.appendChild(dl);
    a.appendChild(body);
    var foot = el("div", "ez-proposal-foot");
    foot.appendChild(el("span", "ez-fine", "Nothing changes until you confirm."));
    var act = el("div", "ez-actions");
    act.appendChild(Button({ label: "Reject", variant: "danger", size: "sm", onClick: p.onReject }));
    act.appendChild(Button({ label: "Edit", size: "sm", onClick: p.onEdit }));
    act.appendChild(Button({ label: p.confirmLabel || "Confirm", variant: "signal", size: "sm", onClick: p.onConfirm }));
    foot.appendChild(act);
    a.appendChild(foot);
    return a;
  }

  window.Easyly = {
    version: "3",
    states: TRUTH,
    classes: {
      Button: ["ez-btn", "ez-btn-primary", "ez-btn-signal", "ez-btn-danger", "ez-btn-quiet", "ez-btn-sm", "ez-actions"],
      TruthLabel: ["ez-truth", "ez-truth-verified", "ez-truth-proposed", "ez-truth-simulation", "ez-truth-unverified", "ez-truth-refused"],
      EvidenceLadder: ["ez-ladder", "ez-rung", "is-reached", "is-current"],
      Proposal: ["ez-proposal", "ez-proposal-head", "ez-proposal-body", "ez-change", "ez-proposal-foot", "is-confirmed"],
      Source: ["ez-sources", "ez-source"],
      Answer: ["ez-answer", "ez-answer-q", "ez-answer-a", "ez-answer-meta"],
      Receipt: ["ez-receipt", "ez-receipt-top"],
      RunLog: ["ez-run", "ez-run-n", "is-done", "is-waiting", "is-blocked", "ez-live"],
      Metric: ["ez-metrics", "ez-metric", "ez-metric-label", "ez-metric-value", "is-unmeasured", "ez-metric-note"],
      Card: ["ez-grid", "ez-card", "ez-card-lead"],
      Tile: ["ez-tile", "ez-tile-off", "ez-pill"],
      Field: ["ez-field", "ez-input", "ez-label", "ez-help", "ez-error", "ez-lang", "is-invalid"],
      Notice: ["ez-notice", "ez-notice-warn", "ez-notice-danger"],
      Divider: ["ez-divider"],
      Band: ["ez-band-alt", "ez-band-deep", "ez-band-signal", "ez-sequence"],
      Header: ["ez-header", "ez-brand", "ez-mark", "ez-nav"],
      Table: ["ez-table-wrap", "ez-table", "ez-num"]
    },
    TruthLabel: TruthLabel,
    Button: Button,
    Source: Source,
    Metric: Metric,
    Proposal: Proposal
  };
})();
