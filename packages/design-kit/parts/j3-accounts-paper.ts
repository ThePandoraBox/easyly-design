/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { given, say, show } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

type Balance = { cell: string; key?: string; text?: string; marker?: string | null };
type Row = { id: string; account: string; villageOrGroup: string; balance: Balance; lastEntry: string };

export type J3AccountsPaperData = (
  | { section: 'head'; firm: string; address?: string; place?: string }
  | { section: 'title'; key: string; group: string }
  | { section: 'table'; columns: string[]; rows: Row[] }
)[];

// Four columns are too narrow for a phone, so a row takes two lines, the balance and last entry under the others.
const second = (column: string) => ['balance', 'last-entry'].includes(column);
const lines = (columns: string[]) => [columns.filter((c) => !second(c)), columns.filter(second)];

// A row is not split across pages: neither inside a line nor between its two lines.
const keep = (line: number) => (line ? 'break-inside:avoid' : 'break-inside:avoid;break-after:avoid');

// The printed list of accounts: its sections, top to bottom, in the order they are given.
export class J3AccountsPaper extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3AccountsPaperData;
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

  // One cell, by the name of its column; the second column is the village for some groups and the group for others.
  private cell(column: string, r: Row) {
    switch (column) {
      case 'account':
        return show(r.account);
      case 'balance':
        return this.balance(r.balance);
      case 'last-entry':
        return show(r.lastEntry);
      default:
        return show(r.villageOrGroup);
    }
  }

  private section(s: J3AccountsPaperData[number]) {
    const w = this.wording;
    switch (s.section) {
      case 'head':
        return html`<h2>${s.firm}</h2> <div class="sub">${show(s.address)}</div> <div class="sub">${show(s.place)}</div>`;
      case 'title':
        return html`<div class="ttl"><span>${say(w, s.key)}</span> <span>${say(w, s.group)}</span></div>`;
      case 'table':
        return html`<table>
          <thead>${lines(s.columns).map((line) => html`<tr>${line.map((c) => html`<th scope="col" align="left">${say(w, c)}</th> `)}</tr> `)}</thead>
          <tbody>${s.rows.map((r) => lines(s.columns).map((line, i) => html`<tr style=${keep(i)}>${line.map((c) => html`<td>${this.cell(c, r)}</td> `)}</tr> `))}</tbody>
        </table>`;
      default:
        return nothing;
    }
  }

  protected render() {
    return html`<div class="scrim"><div class="sheet wide"><div class="sb" tabindex="0"><div class="doc">
      ${(this.data ?? []).map((s) => html`${this.section(s)} `)}
    </div></div></div></div>`;
  }
}

if (!customElements.get('em-j3-accounts-paper')) customElements.define('em-j3-accounts-paper', J3AccountsPaper);
