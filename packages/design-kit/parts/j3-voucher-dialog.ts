/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { given, say, show } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

export type J3VoucherDialogData = {
  kind: string;
  account: string;
  bankSide: string;
  amount: string;
  date: string;
  mode: string;
  modes: string[];
  referenceKey: string;
  reference: string;
  note: string;
  refusal: string | null;
  accounts: string[];
  banks: string[];
};

// The voucher being written: what is chosen, what can be chosen, and why it cannot be saved yet.
export class J3VoucherDialog extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3VoucherDialogData;
  declare wording: Wording;

  constructor() {
    super();
    this.wording = {};
  }

  // The kit styles are global, so the part draws in the light DOM.
  protected createRenderRoot(): HTMLElement {
    return this;
  }

  protected render() {
    const d = this.data;
    if (!d) return nothing;
    const w = this.wording;
    const own = (label: string) => say(w, `j3-voucher-dialog-${label}`);
    const asGiven = (value: string) => value;
    const choices = (values: string[], chosen: string, word: (value: string) => string) =>
      html`<div class="pick">${values.map((v) => html`<span class=${v === chosen ? 'chip on' : 'chip'}>${word(v)}</span> `)}</div>`;
    const line = (label: string, value: string) => html`<div class="kv"><span>${label}</span> <b>${value}</b></div> `;
    return html`<div class="scrim"><div class="sheet" role="dialog" aria-labelledby="j3-voucher-dialog-title">
      <div class="sh"><h3 id="j3-voucher-dialog-title">${say(w, d.kind)} <small>${own('title')}</small></h3></div>
      <div class="sb" tabindex="0">
        <div class="card">${line(own('account'), d.account)}${choices(d.accounts, d.account, asGiven)}</div>
        <div class="card">${line(own('bank-side'), d.bankSide)}${choices(d.banks, d.bankSide, asGiven)}</div>
        <div class="card">${line(own('mode'), say(w, d.mode))}${choices(d.modes, d.mode, (v) => say(w, v))}</div>
        <div class="card">${line(own('date'), d.date)}${line(say(w, d.referenceKey), d.reference)}${line(own('note'), d.note)}</div>
        ${given(d.refusal) ? html`<div class="note" role="alert">${show(say(w, `${d.refusal}`))}</div>` : nothing}
      </div>
      <div class="sf"><div class="tot"><small>${own('amount')}</small> <b>${d.amount}</b></div></div>
    </div></div>`;
  }
}

if (!customElements.get('em-j3-voucher-dialog')) customElements.define('em-j3-voucher-dialog', J3VoucherDialog);
