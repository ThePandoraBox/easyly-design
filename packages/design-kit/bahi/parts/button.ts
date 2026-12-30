import { icon } from '../../parts/icons.ts';
import { data, esc, type Data } from './text.ts';

type Kind = 'pri' | 'pri big' | 'big' | '';

// A path of the same site: one slash first, not followed by another, and no backslash, space or control character, which a browser drops or reads as a slash.
const SAME_SITE = /^\/(?!\/)[^\\\u0000-\u0020\u007f]*$/;

export function Button(label: string, values?: Data, kind?: Kind, name?: string, attrs?: { type?: 'submit' | 'button' | 'reset'; name?: string; value?: string }): string {
  const sent = Object.entries({ type: attrs?.type, name: attrs?.name, value: attrs?.value }).map(([k, v]) => (v === undefined ? '' : ` ${k}="${esc(v)}"`)).join('');
  return `<button class="btn ${kind || ''}"${sent}${data(values)}>${name ? icon(name) : ''}${label}</button>`;
}

// A link drawn as a button, or as a text link with kind 'lnk'. The label is trusted markup.
export function LinkButton(label: string, href: string, kind?: Kind | 'lnk'): string {
  if (typeof href !== 'string' || !SAME_SITE.test(href)) throw new Error('LinkButton: href is not a path of this site');
  return `<a class="${kind === 'lnk' ? 'lnk' : `btn ${kind || ''}`}" href="${esc(href)}">${label}</a>`;
}
