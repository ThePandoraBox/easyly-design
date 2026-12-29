import { esc } from './text.ts';

// What a form that posts needs of a field. Pass the values raw.
export type Field = { name: string; type?: string; required?: boolean; autocomplete?: string };

function posted(field?: Field): string {
  if (!field) return '';
  const type = field.type ? ` type="${esc(field.type)}"` : '';
  const auto = field.autocomplete ? ` autocomplete="${esc(field.autocomplete)}"` : '';
  return ` name="${esc(field.name)}"${type}${field.required ? ' required' : ''}${auto}`;
}

export function FormRow(label: string, inner: string): string {
  return `<div class="ln"><span>${label}</span>${inner}</div>`;
}

export function FormLine(label: string, id: string, value?: string | number | null, numeric?: 1, placeholder?: string, field?: Field): string {
  return `<div class="ln"><label for="f-${id}">${label}</label><input class="inp ${numeric ? 'num' : ''}" id="f-${id}" data-f="${id}"${numeric ? ' inputmode="decimal"' : ''} placeholder="${esc(placeholder || '')}" value="${esc(value)}"${posted(field)}></div>`;
}

export function FormSelect(label: string, id: string, value: string, options: [string, string][], field?: Pick<Field, 'name' | 'required'>): string {
  const list = options.map(([v, text]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${text}</option>`);
  return `<div class="ln"><label for="f-${id}">${label}</label><select class="inp" id="f-${id}" data-f="${id}"${posted(field)}>${list.join('')}</select></div>`;
}

export function HiddenField(name: string, value: string): string {
  return `<input type="hidden" name="${esc(name)}" value="${esc(value)}">`;
}

export function RadioLine(label: string, name: string, value: string, checked: boolean): string {
  return `<label class="fp-radio"><input type="radio" name="${esc(name)}" value="${esc(value)}"${checked ? ' checked' : ''}><span>${esc(label)}</span></label>`;
}
