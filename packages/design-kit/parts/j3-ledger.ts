/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { balance, given, particulars, say, show } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

type Bal = { text: string; marker: string | null };
type Particulars = { key: string; params: Record<string, string | number> };

export type J3LedgerData = {
  account: string;
  village?: string;
  periodKey: string;
  broughtForward: Bal;
  rows: { date: string; particulars: Particulars; debit: string; credit: string; balance: Bal }[];
  totalDebit: string;
  totalCredit: string;
  closing: Bal;
  note: string | null;
  noEntry: boolean;
};

// A figure's cell on a narrow screen: the word after a balance may go to the next line, and the figure gets
// smaller and the cell's sides thinner, so that the figure is never cut off.
const fit = 'white-space:normal;font-size:min(1em,3.9cqi);padding-inline:min(8px,1.5cqi)';

// One account's ledger. An entry takes two lines, its date and particulars above its figures,
// so that on a phone no figure is cut off or runs into the next one.
export class J3Ledger extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3LedgerData;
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
    const own = (label: string) => say(w, `j3-ledger-${label}`);
    const entry = (what: unknown, debit: string, credit: string, bal?: Bal) => html`
      <tr><td colspan="3">${what}</td></tr>
      <tr><td class="r" style=${fit}>${show(debit)}</td> <td class="r" style=${fit}>${show(credit)}</td> <td class="r" style=${fit}>${bal ? balance(bal, w) : nothing}</td></tr>`;
    return html`<div class="kit"><div class="solo" tabindex="0"><div style="container-type:inline-size">
      <div class="who"><div><b>${d.account}</b> <small>${show(d.village)}</small></div> <span class="chip">${say(w, d.periodKey)}</span></div>
      <table class="tbl">
        <thead>
          <tr><th colspan="3"><span>${own('date')}</span> <span>${own('particulars')}</span></th></tr>
          <tr><th class="r" scope="col">${own('debit')}</th> <th class="r" scope="col">${own('credit')}</th> <th class="r" scope="col">${own('balance')}</th></tr>
        </thead>
        <tbody>
          ${entry(own('brought-forward'), '', '', d.broughtForward)}
          ${d.rows.map((r) => entry(html`<b>${r.date}</b> ${particulars(r.particulars, w)}`, r.debit, r.credit, r.balance))}
          ${d.noEntry ? html`<tr><td colspan="3" class="empty">${own('no-entry')}</td></tr>` : nothing}
        </tbody>
        <tfoot>${entry(own('totals'), d.totalDebit, d.totalCredit)}</tfoot>
      </table>
      <div class="big"><small>${own('closing')}</small> <b>${balance(d.closing, w)}</b></div>
      ${given(d.note) ? html`<div class="note info">${show(say(w, `${d.note}`))}</div>` : nothing}
    </div></div></div>`;
  }
}

if (!customElements.get('em-j3-ledger')) customElements.define('em-j3-ledger', J3Ledger);
