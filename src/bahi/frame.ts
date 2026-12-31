import { LitElement, html, nothing, unsafeCSS } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import tokens from '../../packages/design-kit/bahi/tokens.css?inline';
import styles from '../../packages/design-kit/bahi/css/index.css?inline';

// axe does not measure contrast over a background image, and passes the text instead. So the accessibility run draws the same colours without the paper and cloth textures; Storybook and the screenshots keep them.
const plain = '__vitest_browser__' in globalThis ? '.em,.em *,.em *::before,.em *::after{background-image:none!important}' : '';

// One part of the ledger look, drawn in a shadow root: its stylesheet and that of the sample kit use the same class names, so neither may reach the other.
export class BahiFrame extends LitElement {
  static properties = { body: { type: String }, theme: { type: String }, height: { type: String } };
  static styles = unsafeCSS((tokens + styles + plain).replaceAll(':root:where(:not([data-theme]))', ':host(:where(:not([data-theme])))').replaceAll(':root:not([data-theme])', ':host(:not([data-theme]))').replaceAll(':root', ':host'));

  declare body: string;
  declare theme: string;
  declare height: string;

  constructor() {
    super();
    this.body = '';
    this.theme = 'light';
    this.height = 'auto';
  }

  // HARDCODED: the frame's padding 14px 16px and zero minimum height; source: this story frame's own choice, seen in the bahi-* snapshots.
  protected render() {
    return html`<div class="em" data-theme=${this.theme || nothing} lang="hi" style="min-height:0;padding:14px 16px;height:${this.height}">${unsafeHTML(this.body)}</div>`;
  }
}

if (!customElements.get('bahi-frame')) customElements.define('bahi-frame', BahiFrame);

// A part in both themes, one above the other, so each test sees both.
export const both = ({ body, height }: { body: string; height?: string }) =>
  html`${['light', 'dark'].map((theme) => html`<bahi-frame .body=${body} .theme=${theme} .height=${height ?? 'auto'}></bahi-frame>`)}`;

// Waits until both frames have drawn, and gives the light one's root.
export async function drawn(canvas: HTMLElement): Promise<ShadowRoot> {
  const frames = [...canvas.querySelectorAll<BahiFrame>('bahi-frame')];
  await Promise.all(frames.map((f) => f.updateComplete));
  return frames[0].shadowRoot!;
}
