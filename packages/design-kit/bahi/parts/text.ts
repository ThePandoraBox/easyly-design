// What every part shares: the language of the few words a part writes itself, escaping, and data attributes.
export type Lang = 'hi' | 'en';
export type Data = Record<string, string>;

let lang: Lang = 'hi';

export function setLanguage(next: Lang): void {
  lang = next;
}

export function say(hi: string, en: string): string {
  return lang === 'hi' ? hi : en;
}

const MARKS: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

// For values a person can type that a part puts in unescaped. Data values, FormLine value and placeholder and FormSelect values are escaped by the part: pass those raw.
export function esc(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (c) => MARKS[c] ?? c);
}

export function data(values?: Data): string {
  return Object.entries(values ?? {}).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
}
