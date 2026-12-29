import { LitElement, css, html, unsafeCSS } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import tokens from '../kit/tokens.css?inline';
import styles from '../kit/admin-data.css?inline';

// One admin data part in a shadow root with its own two stylesheets: the kit's base stylesheet, which Storybook loads, has no place on an admin page.
class AdminDataFrame extends LitElement {
  static properties = { body: { type: String } };
  // Storybook also loads kit/print.css, which hides everything under body in print; a page that draws these parts does not link it.
  static styles = [unsafeCSS(tokens + styles), css`@media print { :host { visibility: visible !important; } }`];

  declare body: string;

  constructor() {
    super();
    this.body = '';
  }

  // HARDCODED: the padding 16px and the font 400 15px/1.5; source: the admin layout's phone padding and font.
  protected render() {
    return html`<div class="em" style="padding:16px;background:var(--paper);color:var(--ink);font:400 15px/1.5 var(--f)">${unsafeHTML(this.body)}</div>`;
  }
}

if (!customElements.get('admin-data-frame')) customElements.define('admin-data-frame', AdminDataFrame);

export const framed = (body: string) => html`<admin-data-frame .body=${body}></admin-data-frame>`;

export async function drawn(canvas: HTMLElement): Promise<ShadowRoot> {
  const frame = canvas.querySelector<AdminDataFrame>('admin-data-frame')!;
  await frame.updateComplete;
  return frame.shadowRoot!;
}
