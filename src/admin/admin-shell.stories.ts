// provenance: made up. Made-up entries, firms and figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { LitElement, css, html, unsafeCSS } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { expect } from 'storybook/test';
import tokens from '../kit/tokens.css?inline';
import { adminShell, type AdminShellArgs } from '../parts/admin-shell.ts';

const parse = (page: string): Document => new DOMParser().parseFromString(page, 'text/html');

// The page's body and style in a shadow root, as a browser draws them: the kit's base stylesheet, which Storybook loads, has no place on this page.
class AdminShellFrame extends LitElement {
  static properties = { page: { type: String } };
  // Storybook also loads kit/print.css, which hides everything under body in print; the real page does not link it.
  static styles = [unsafeCSS(tokens), css`@media print { :host { visibility: visible !important; } }`];

  declare page: string;

  constructor() {
    super();
    this.page = '';
  }

  protected render() {
    const { head, body } = parse(this.page);
    return html`${unsafeHTML(head.querySelector('style')?.outerHTML ?? '')}<div class=${body.className}>${unsafeHTML(body.innerHTML)}</div>`;
  }
}

if (!customElements.get('admin-shell-frame')) customElements.define('admin-shell-frame', AdminShellFrame);

const meta: Meta<AdminShellArgs> = {
  title: 'Admin/admin-shell',
  render: (a) => html`<admin-shell-frame .page=${adminShell(a)}></admin-shell-frame>`,
};

export default meta;

const row = (cells: string[]): string => `<tr>${cells.map((c, i) => `<td${i === 2 ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`;

export const Default: StoryObj<AdminShellArgs> = {
  args: {
    title: 'Dashboard <b>& "more"</b>',
    nav: [
      { href: '/admin', text: 'Dashboard' },
      { href: '/admin/firms', text: 'Firms & "teams"' },
      { href: '/admin/records', text: 'Records' },
      { href: '/admin/help', text: 'Help' },
    ],
    current: '/admin',
    inner:
      '<p>Open a page from the navigation.</p><h2>Latest entries</h2><table><thead><tr><th>Entry</th><th>Firm</th><th>Amount</th></tr></thead><tbody>' +
      row(['E-1', 'Sample firm one', '1,250.00']) +
      row(['E-2', 'Sample firm two', '65,628.00']) +
      '</tbody></table><p><a href="/admin/records">All records</a></p>',
  },
  play: async ({ args, canvasElement }) => {
    const text = adminShell(args);
    const page = parse(text);
    await expect(text.startsWith('<!doctype html>')).toBe(true);
    await expect(page.querySelectorAll('nav')).toHaveLength(1);
    await expect(page.querySelectorAll('nav[data-easyly-admin-nav]')).toHaveLength(1);
    await expect(page.querySelectorAll('main')).toHaveLength(1);
    await expect(page.querySelectorAll('h1')).toHaveLength(1);
    await expect(page.querySelectorAll('script')).toHaveLength(0);
    await expect(page.body.classList.contains('em')).toBe(true);
    await expect(page.querySelector('link[rel="stylesheet"]')?.getAttribute('href')).toBe('/design-kit/kit/tokens.css');
    // Drawn as text, never as markup.
    await expect(page.title).toBe(args.title);
    await expect(page.querySelector('h1')?.textContent).toBe(args.title);
    const links = [...page.querySelectorAll('nav a')];
    await expect(links.map((a) => ({ href: a.getAttribute('href'), text: a.textContent }))).toEqual(args.nav);
    await expect(links.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.getAttribute('href'))).toEqual([args.current]);
    // A page that belongs to no entry marks none, and an address outside the site is refused.
    await expect(adminShell({ ...args, current: '/admin/other' })).not.toContain('aria-current=');
    for (const href of ['//example.com', '/\\example.com', '/\t/example.com', '/\n/example.com', '/\r/example.com', '/admin\n', 'https://example.com', 'javascript:0', '']) {
      await expect(() => adminShell({ ...args, nav: [{ href, text: 'x' }] })).toThrow('a path of this site');
    }
    const frame = canvasElement.querySelector<AdminShellFrame>('admin-shell-frame')!;
    await frame.updateComplete;
    await expect(['fixed', 'sticky']).toContain(getComputedStyle(frame.shadowRoot!.querySelector('nav')!).position);
    // On a phone, a jump to the page leaves its heading under the navigation's lower edge. In a frame of its own, because the rule is on html.
    const phone = document.createElement('iframe');
    phone.style.cssText = 'width:360px;height:480px';
    phone.srcdoc = adminShell({ ...args, inner: '<p>line</p>'.repeat(80) }).replace('</head>', `<style>${tokens}</style></head>`);
    const drawn = new Promise((done) => phone.addEventListener('load', done, { once: true }));
    canvasElement.append(phone);
    await drawn;
    const inPhone = phone.contentDocument!;
    inPhone.querySelector('main')!.scrollIntoView();
    const heading = inPhone.querySelector('h1')!.getBoundingClientRect().top;
    const covered = inPhone.querySelector('nav')!.getBoundingClientRect().bottom;
    phone.remove();
    await expect(covered).toBeGreaterThan(0);
    await expect(heading).toBeGreaterThanOrEqual(covered);
  },
};
