/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { say } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

export type J3BankTilesData = {
  tiles: { id: string; name: string; amount: string; credit: boolean }[];
  more: { key: string; count: number } | null;
};

// The cash and bank balances, one tile each. A credit balance has its own colour and its own word.
export class J3BankTiles extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3BankTilesData;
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
    return html`<div class="solo"><div><div class="grid3">
      ${d.tiles.map(
        (t) => html`<div class="tile"><span>${t.name}</span> <b class=${t.credit ? 'dena' : 'lena'}>${t.amount}</b> ${
          t.credit ? html`<small>${say(w, 'j3-bank-tiles-credit')}</small>` : nothing
        }</div> `,
      )}
      ${d.more ? html`<div class="tile"><span>${say(w, d.more.key)}</span> <b>${d.more.count}</b></div>` : nothing}
    </div></div></div>`;
  }
}

if (!customElements.get('em-j3-bank-tiles')) customElements.define('em-j3-bank-tiles', J3BankTiles);
