/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { balance, given, inWords, pair, particulars, say, show } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

type Bal = { text: string; marker: string | null };
type Part = { n: number; unit: string } | { n: Part[]; unit: string };
type Words = { rupees: Part[]; paise?: number };
type Particulars = { key: string; params?: Record<string, string | number> };
type Row = { row: string; date: string; particulars: Particulars; debit: string; credit: string; balance: Bal };
type Period = { key: string; date?: string } | { start: string; end: string };

export type J3LedgerPaperData = (
  | { section: 'head'; top?: string; firm: string; address?: string; place?: string; taxId?: string }
  | { section: 'title'; key: string }
  | { section: 'account'; name: string; village?: string; taxId?: string; period: Period }
  | { section: 'table'; columns: readonly string[]; rows: Row[] }
  | { section: 'closing'; balance: Bal; note?: string }
  | { section: 'words'; words: Words }
  | { section: 'signatures'; left: string; rightKey: string; firm: string }
)[];

// Figures stand on the right. The kit's class for that also keeps them on one line, and on a phone they then run
// into the next column, so the cell says it itself. The kit puts headings on the left, so a heading says it as a style.
const figure = (column: string) => ['debit', 'credit', 'balance'].includes(column);
const side = (column: string) => (figure(column) ? 'right' : 'left');
// Five columns are too narrow for a phone, so a row takes two lines, the figures under the date and particulars.
const lines = (columns: readonly string[]) => [columns.filter((c) => !figure(c)), columns.filter(figure)];
const span = (column: string) => (column === 'particulars' ? 2 : 1);
// The kit lets a paper's cell break anywhere. A figure must stay whole, so on a narrow box it gets smaller instead.
const whole = (column: string) => (figure(column) ? 'overflow-wrap:normal;font-size:min(1em,4.2cqi)' : nothing);
// An entry is not split across pages: neither inside a line nor between its two lines.
const keep = (line: number) => (line ? 'break-inside:avoid' : 'break-inside:avoid;break-after:avoid');

// The printed ledger: its sections, top to bottom, in the order they are given.
export class J3LedgerPaper extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3LedgerPaperData;
  declare wording: Wording;

  constructor() {
    super();
    this.wording = {};
  }

  // The kit styles are global, so the part draws in the light DOM.
  protected createRenderRoot(): HTMLElement {
    return this;
  }

  // The part is what the kit's screen lays out, so the part itself scrolls where the screen has a fixed height. It sets
  // no display, so that `hidden` and a display of the caller's own still hide it.
  connectedCallback() {
    super.connectedCallback();
    Object.assign(this.style, { minHeight: '0', overflow: 'auto' });
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
  }

  // One cell, by the name of its column, so the cells keep the order of the columns.
  private cell(column: string, r: Row) {
    switch (column) {
      case 'date':
        return show(r.date);
      case 'particulars':
        return particulars(r.particulars, this.wording);
      case 'debit':
        return show(r.debit);
      case 'credit':
        return show(r.credit);
      case 'balance':
        return balance(r.balance, this.wording);
      default:
        return nothing;
    }
  }

  private section(s: J3LedgerPaperData[number]) {
    const w = this.wording;
    const own = (label: string) => say(w, `j3-ledger-paper-${label}`);
    const maybe = (label: string, value?: string) => (given(value) ? pair(own(label), value) : nothing);
    const period = (p: Period) =>
      'key' in p
        ? pair(own('period'), html`<span>${say(w, p.key)}</span> ${show(p.date)}`)
        : html`${maybe('period-start', p.start)}${maybe('period-end', p.end)}`;
    switch (s.section) {
      case 'head':
        return html`<div class="sub">${show(s.top)}</div> <h2>${s.firm}</h2> <div class="sub">${show(s.address)}</div>
          <div class="sub">${show(s.place)}</div>
          ${given(s.taxId) ? html`<div class="sub"><span>${own('tax-id')}</span> <span>${s.taxId}</span></div>` : nothing}`;
      case 'title':
        return html`<div class="ttl">${say(w, s.key)}</div>`;
      case 'account':
        return html`<div>${pair(own('account'), s.name)}${maybe('village', s.village)}${maybe('tax-id', s.taxId)}${period(s.period)}</div>`;
      case 'table':
        return html`<table>
          <thead>${lines(s.columns).map((line) => html`<tr>${line.map((c) => html`<th scope="col" colspan=${span(c)} style="text-align:${side(c)}">${say(w, c)}</th> `)}</tr> `)}</thead>
          <tbody>${s.rows.map((r) => lines(s.columns).map((line, i) => html`<tr style=${keep(i)}>${line.map((c) => html`<td colspan=${span(c)} align=${side(c)} style=${whole(c)}>${this.cell(c, r)}</td> `)}</tr> `))}</tbody>
        </table>`;
      case 'closing':
        return html`<div class="two">${pair(own('closing'), balance(s.balance, w))} <div>${given(s.note) ? show(say(w, `${s.note}`)) : nothing}</div></div>`;
      case 'words':
        return inWords(s.words, w, own('paise'));
      case 'signatures':
        return html`<div class="sign"><span>${s.left}</span> <span><span>${say(w, s.rightKey)}</span> <span>${s.firm}</span></span></div>`;
      default:
        return nothing;
    }
  }

  protected render() {
    // No sheet around the paper: the kit's sheet has a height limit, and on a phone the foot of the ledger was then out
    // of sight. The part scrolls only where the kit's screen has a fixed height; on a phone the screen grows instead.
    // The box is a size container, so that the figures can follow its width.
    return html`<div class="doc" style="container-type:inline-size">
      ${(this.data ?? []).map((s) => html`${this.section(s)} `)}
    </div>`;
  }
}

if (!customElements.get('em-j3-ledger-paper')) customElements.define('em-j3-ledger-paper', J3LedgerPaper);
