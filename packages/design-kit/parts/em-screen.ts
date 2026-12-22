import { LitElement, html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { icon } from './icons.ts';

// One screen of the sample kit. It takes every string as an argument and holds no data of its own.
// body: the shell markup; sheet: the open sheet or paper, placed inside the shell; extra: markup placed after the sheet.
export class EmScreen extends LitElement {
  static properties = {
    body: { type: String },
    sheet: { type: String },
    extra: { type: String },
    theme: { type: String },
    scale: { type: String },
    lang: { type: String },
  };

  declare body: string;
  declare sheet: string;
  declare extra: string;
  declare theme: string;
  declare scale: string;
  declare lang: string;

  constructor() {
    super();
    this.body = '';
    this.sheet = '';
    this.extra = '';
    this.theme = 'khet';
    this.scale = '1';
    this.lang = 'hi';
  }

  // The kit styles are global, so the screen draws in the light DOM.
  protected createRenderRoot(): HTMLElement {
    return this;
  }

  protected render() {
    const inner = this.body.replace('<div id="sh"></div>', '<div id="sh">' + this.sheet + '</div>' + this.extra);
    const drawn = inner.replace(/\{\{ic:(\w+)\}\}/g, (_m, name: string) => icon(name));
    return html`<div class="em" data-theme=${this.theme} data-scale=${this.scale} lang=${this.lang}>${unsafeHTML(drawn)}</div>`;
  }
}

if (!customElements.get('em-screen')) customElements.define('em-screen', EmScreen);
