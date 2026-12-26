/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { given, inWords, pair, say, show } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

type Part = { n: number; unit: string } | { n: Part[]; unit: string };
type Words = { rupees: Part[]; paise?: number };

export type J3VoucherPaperData = (
  | { section: 'head'; firm: string; tradeKey: string; place?: string }
  | { section: 'title'; titleKey: string; number: number; date: string }
  | { section: 'party'; key: string; name: string; village?: string }
  | { section: 'amount'; key: string; text: string }
  | { section: 'bank'; key: string; name: string; mode: string; reference?: string }
  | { section: 'note'; text: string }
  | { section: 'words'; words: Words }
  | { section: 'signatures'; left: string; rightKey: string; firm: string }
)[];

// The printed voucher: its sections, top to bottom, in the order they are given.
export class J3VoucherPaper extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3VoucherPaperData;
  declare wording: Wording;

  constructor() {
    super();
    this.wording = {};
  }

  // The kit styles are global, so the part draws in the light DOM.
  protected createRenderRoot(): HTMLElement {
    return this;
  }

  private section(s: J3VoucherPaperData[number]) {
    const w = this.wording;
    const own = (label: string) => say(w, `j3-voucher-paper-${label}`);
    const maybe = (label: string, value?: string) => (given(value) ? pair(own(label), value) : nothing);
    switch (s.section) {
      case 'head':
        return html`<h2>${s.firm}</h2> <div class="sub">${say(w, s.tradeKey)}</div> <div class="sub">${show(s.place)}</div>`;
      case 'title':
        return html`<div class="ttl">${say(w, s.titleKey)}</div> <div class="two">${pair(own('number'), s.number)}${pair(own('date'), s.date)}</div>`;
      case 'party':
        return html`<div class="two">${pair(say(w, s.key), s.name)}${maybe('village', s.village)}</div>`;
      case 'amount':
        return html`<div class="two">${pair(say(w, s.key), s.text)}</div>`;
      case 'bank':
        return html`<div class="two">${pair(say(w, s.key), s.name)}${pair(own('mode'), say(w, s.mode))}${maybe('reference', s.reference)}</div>`;
      case 'note':
        return html`<div class="two">${maybe('note', s.text)}</div>`;
      case 'words':
        return inWords(s.words, w, own('paise'));
      case 'signatures':
        return html`<div class="sign"><span>${s.left}</span> <span><span>${say(w, s.rightKey)}</span> <span>${s.firm}</span></span></div>`;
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

if (!customElements.get('em-j3-voucher-paper')) customElements.define('em-j3-voucher-paper', J3VoucherPaper);
