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

// Every value a person can type goes through this before it is given to a part.
export function esc(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (c) => MARKS[c]);
}

export function data(values?: Data): string {
  return Object.entries(values ?? {}).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
}
