/// <reference lib="dom" />
import { LitElement, html, nothing } from 'lit';
import { say } from './j3-common.ts';
import type { Wording } from './j3-common.ts';

export type J3BanksSettingsData = { banks: string[] };

// The banks in their order. The first one is marked, because a new voucher offers it first.
export class J3BanksSettings extends LitElement {
  static properties = { data: { attribute: false }, wording: { attribute: false } };

  declare data: J3BanksSettingsData;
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
    const own = (label: string) => say(this.wording, `j3-banks-settings-${label}`);
    return html`<div class="scrim"><div class="sheet wide" role="dialog" aria-labelledby="j3-banks-settings-title">
      <div class="sh"><h3 id="j3-banks-settings-title">${own('title')}</h3></div>
      <div class="sb" tabindex="0">${d.banks.map(
        (bank, i) => html`<div class="card who"><div><b>${bank}</b></div> ${i === 0 ? html`<span class="tag lena">${own('first')}</span>` : nothing}</div> `,
      )}</div>
      <div class="sf"><small class="hint">${own('hint')}</small></div>
    </div></div>`;
  }
}

if (!customElements.get('em-j3-banks-settings')) customElements.define('em-j3-banks-settings', J3BanksSettings);
