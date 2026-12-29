// What the three admin data parts share: how a field is described, and how one value is drawn. Text in, markup out; no script.

/** `long` keeps its line breaks, `number` stands to the right, `masked` is a secret that is never drawn. */
export type AdminFieldKind = 'text' | 'long' | 'number' | 'masked';

export interface AdminField {
  /** The key of the value in a row, and the name a form sends. */
  readonly key: string;
  readonly label: string;
  readonly kind: AdminFieldKind;
  /** The header sorts by it. */
  readonly sortable?: boolean;
  /** Left out of the table; the record always draws it. */
  readonly recordOnly?: boolean;
  /** Where it can be typed. Left out: nowhere, it is drawn as text in a form too. */
  readonly writable?: 'create' | 'always';
  readonly required?: boolean;
  /** The only values it takes, each with its word, in the order drawn. A yes or no is two of them. */
  readonly options?: readonly (readonly [value: string, text: string])[];
  readonly hint?: string;
}

/** Every value arrives as text, ready to show; null is a value the row does not have. A masked field takes true or false: is one set. */
export type AdminRow = Readonly<Record<string, string | boolean | null>>;

/** The words every part needs. */
export interface AdminValueWords {
  readonly none: string;
  readonly masked: string;
}

export const esc = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** A path of this site: one slash first, never another site's address or a script. */
export function sitePath(href: string): string {
  if (!/^\/(?![/\\])/.test(href) || /[\t\n\r]/.test(href)) throw new Error('admin parts: a link takes a path of this site');
  return href;
}

/** A row's value of a field. A key that is not there is an error, never a blank: it is not the same as no value (null). */
export function fieldValue(field: AdminField, row: AdminRow): string | boolean | null {
  const value = Object.hasOwn(row, field.key) ? row[field.key] : undefined;
  if (value === undefined) throw new Error(`admin parts: the row has no value for ${field.key}`);
  return value;
}

/** The value of a field as it is read, for the table, the list and the record. */
export function fieldText(field: AdminField, row: AdminRow, words: AdminValueWords): string {
  const value = fieldValue(field, row);
  if (field.kind === 'masked') {
    // A secret never reaches a page, by mistake either: only whether one is set.
    if (typeof value === 'string') throw new Error(`admin parts: ${field.key} is masked and takes true or false`);
    return value ? `<span class="adm-mut">${esc(words.masked)}</span>` : `<span class="adm-mut">${esc(words.none)}</span>`;
  }
  if (typeof value === 'boolean') throw new Error(`admin parts: ${field.key} takes text`);
  if (value === null) return `<span class="adm-mut">${esc(words.none)}</span>`;
  return esc(field.options?.find(([v]) => v === value)?.[1] ?? value);
}
