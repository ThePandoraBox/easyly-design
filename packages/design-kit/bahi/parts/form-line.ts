import { esc } from './text.ts';

export function FormRow(label: string, inner: string): string {
  return `<div class="ln"><span>${label}</span>${inner}</div>`;
}

export function FormLine(label: string, id: string, value?: string | number | null, numeric?: 1, placeholder?: string): string {
  return `<div class="ln"><label for="f-${id}">${label}</label><input class="inp ${numeric ? 'num' : ''}" id="f-${id}" data-f="${id}"${numeric ? ' inputmode="decimal"' : ''} placeholder="${esc(placeholder || '')}" value="${esc(value)}"></div>`;
}

export function FormSelect(label: string, id: string, value: string, options: [string, string][]): string {
  const list = options.map(([v, text]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${text}</option>`);
  return `<div class="ln"><label for="f-${id}">${label}</label><select class="inp" id="f-${id}" data-f="${id}">${list.join('')}</select></div>`;
}
