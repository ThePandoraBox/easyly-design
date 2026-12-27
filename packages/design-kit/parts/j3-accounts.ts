/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { given, say, show } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

type Balance = { cell: string; key?: string; text?: string; marker?: string | null };
type Row = { id: string; account: string; villageOrGroup: string; balance: Balance; lastEntry: string };

export type J3AccountsData = { group: string; counts: Record<string, number>; columns: string[]; rows: Row[] };

// The list of accounts of one group. The four columns stand two by two, the second and the fourth under the first
// and the third, so that on a phone no figure is cut off.
export class J3Accounts extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3AccountsData;
  declare wording: Wording;

  constructor() {
    super();
    this.wording = {};
  }

  // The kit styles are global, so the part draws in the light DOM.
  protected createRenderRoot(): HTMLElement {
    return this;
  }

  // A chip has a word and maybe an amount; an amount has a marker; a blank has neither.
  private balance(b: Balance) {
    const word = (key?: string | null) => (given(key) ? show(say(this.wording, `${key}`)) : nothing);
    return html`${word(b.key)} ${show(b.text)} ${word(b.marker)}`;
  }

  protected render() {
    const d = this.data;
    if (!d) return nothing;
    const w = this.wording;
    const [account, place, amount, last] = d.columns;
    const head = (column?: string) => (given(column) ? show(say(w, `${column}`)) : nothing);
    return html`<div class="kit"><div class="solo" tabindex="0"><div>
      <h3>${say(w, d.group)}</h3>
      <div class="pick">${Object.entries(d.counts).map(
        ([group, count]) => html`<span class=${group === d.group ? 'chip on' : 'chip'}><span>${say(w, group)}</span> <b>${count}</b></span> `,
      )}</div>
      <table class="tbl">
        <thead><tr><th scope="col">${head(account)} ${head(place)}</th> <th class="r" scope="col">${head(amount)} ${head(last)}</th></tr></thead>
        <tbody>${d.rows.map(
          (r) => html`<tr>
            <td><b>${r.account}</b> <small>${show(r.villageOrGroup)}</small></td>
            <td class="r" style="white-space:normal">${this.balance(r.balance)} <small>${show(r.lastEntry)}</small></td>
          </tr>`,
        )}</tbody>
      </table>
    </div></div></div>`;
  }
}

if (!customElements.get('em-j3-accounts')) customElements.define('em-j3-accounts', J3Accounts);
