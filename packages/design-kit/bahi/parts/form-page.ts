import { icon } from '../../parts/icons.ts';
import { esc } from './text.ts';

// The page that holds one form. Pass the title raw; inner is trusted markup. It brings its own element with class "em".
export function FormPage({ title, inner }: { title: string; inner: string }): string {
  return `<div class="em fp"><main><h1 class="h5">${esc(title)}</h1>${inner}</main></div>`;
}

export function OrLine(word: string): string {
  return `<div class="fp-or">${esc(word)}</div>`;
}

export function ErrorLine(text: string): string {
  return `<p class="fp-err dena" role="alert">${icon('alert')}<span>${esc(text)}</span></p>`;
}
