/// <reference lib="dom" />
import { html, nothing } from 'lit';
import type { TemplateResult } from 'lit';

// What the journey 3 parts share: words looked up by key, and values drawn as given.
// Every value stands in its own element with white space around it.
export type Wording = Record<string, string>;
type Amount = { text: string; marker: string | null };
type WordPart = { n: number | WordPart[]; unit: string };
type InWords = { rupees: WordPart[]; paise?: number };
type Saying = { key: string; params?: Record<string, string | number> };

// A key with no wording is drawn as the key.
export const say = (wording: Wording, key: string): string => wording[key] ?? key;

export const given = (value: unknown): boolean => value !== undefined && value !== null && value !== '';

// A value that may be absent, null or empty: then nothing is drawn.
export const show = (value: string | number | null | undefined) => (given(value) ? html`<span>${value}</span>` : nothing);

export const balance = (amount: Amount, wording: Wording) =>
  html`<span>${amount.text}</span> ${amount.marker ? html`<small>${say(wording, amount.marker)}</small>` : nothing}`;

// The params whose values are the product's own words. Any other value is text a person or an account supplied.
const worded = ['kind', 'mode'];

export const particulars = (saying: Saying, wording: Wording) =>
  html`<span>${say(wording, saying.key)}</span> ${Object.entries(saying.params ?? {}).map(([name, value]) => html`<span>${worded.includes(name) ? say(wording, `${value}`) : value}</span> `)}`;

// One label and its value, side by side.
export const pair = (label: string, value: unknown) => html`<div><span>${label}</span> <b>${value}</b></div> `;

const wordPart = (part: WordPart, wording: Wording): TemplateResult => html`${
  Array.isArray(part.n)
    ? part.n.map((inner) => wordPart(inner, wording))
    : html`<span>${say(wording, `words-${part.n}`)}</span> `
}${part.unit === 'none' ? nothing : html`<span>${say(wording, `words-${part.unit}`)}</span> `}`;

// An amount in words, in the order of its parts; the paise, with their own label, only when there are some.
export const inWords = (words: InWords, wording: Wording, paiseLabel: string) => html`<div class="wd">
  ${words.rupees.map((part) => wordPart(part, wording))}
  ${given(words.paise) ? html`<span>${say(wording, `words-${words.paise}`)}</span> <span>${paiseLabel}</span>` : nothing}
</div>`;
