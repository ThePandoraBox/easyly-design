import { data, esc, type Data } from './text.ts';

// Every string here is escaped, so pass them raw; only inner is trusted markup made by kit parts.

export type Segment = string | { strong: string } | { link: string; href: string; external?: boolean };
export type ListItem = { data: Data; text: string };

// A path of the same site: one slash first, not followed by a slash or a backslash, and no space or control character.
const SAME_SITE = /^\/(?![/\\])[^\u0000-\u0020\u007f-\u009f]*$/;
// An address off the site, taken only from a link marked external.
const EXTERNAL = /^(?:https|mailto):[^\u0000-\u0020\u007f-\u009f]*$/;
const DATA_KEY = /^[a-z][a-z0-9-]*$/;

function address(value: unknown, rule: RegExp, what: string): string {
  if (typeof value !== 'string' || !rule.test(value)) throw new Error(`${what} is not an address this part takes`);
  return esc(value);
}

function keyed(values?: Data): string {
  for (const key of Object.keys(values ?? {})) if (!DATA_KEY.test(key)) throw new Error('a data key holds lower-case letters, digits and hyphens, and starts with a letter');
  return data(values);
}

export function Form({ method, action, inner }: { method: 'GET' | 'POST'; action: string; inner: string }): string {
  if (method !== 'GET' && method !== 'POST') throw new Error('Form: method is GET or POST');
  return `<form method="${method}" action="${address(action, SAME_SITE, 'Form: action')}">${inner}</form>`;
}

function segment(part: Segment): string {
  if (typeof part === 'string') return esc(part);
  if ('strong' in part) return `<strong>${esc(part.strong)}</strong>`;
  return `<a href="${address(part.href, part.external ? EXTERNAL : SAME_SITE, 'TextLine: href')}">${esc(part.link)}</a>`;
}

export function TextLine(segments: Segment[], opts?: { role?: 'status' | 'alert'; data?: Data }): string {
  const role = opts?.role;
  if (role !== undefined && role !== 'status' && role !== 'alert') throw new Error('TextLine: role is status or alert');
  return `<p${role ? ` role="${role}"` : ''}${keyed(opts?.data)} class="tl">${segments.map(segment).join('')}</p>`;
}

export function Fieldset(legend: string, inner: string): string {
  return `<fieldset><legend>${esc(legend)}</legend>${inner}</fieldset>`;
}

export function ListBlock({ data: values, heading, items, note }: { data: Data; heading: string; items: ListItem[]; note?: string }): string {
  const list = items.map((item) => `<li${keyed(item.data)}>${esc(item.text)}</li>`).join('');
  return `<div${keyed(values)}><strong>${esc(heading)}</strong><ul>${list}</ul>${note ? TextLine([note]) : ''}</div>`;
}
