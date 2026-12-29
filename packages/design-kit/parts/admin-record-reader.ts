// The record reader: one row, whole, as a fragment for a page: read it, change it, add it or delete it. A change is a plain form post
// to an address of this site; the server that takes it checks who may do it, and every value again.
import { esc, fieldText, fieldValue, sitePath, type AdminField, type AdminRow, type AdminValueWords } from './admin-fields.ts';

export interface AdminRecordWords extends AdminValueWords {
  readonly edit: string;
  readonly save: string;
  readonly remove: string;
  /** The button that deletes, on the page that asks. */
  readonly removeYes: string;
  /** Drawn over the record on that page: what is deleted and that it can't be undone. */
  readonly removeAsk: string;
  readonly cancel: string;
  readonly required: string;
  /** Drawn over the form when a field was refused. */
  readonly refused: string;
}

interface Common {
  readonly fields: readonly AdminField[];
  readonly words: AdminRecordWords;
}

/** Sent back with the form and drawn nowhere: the page's one-time value, and the row's version, so a change made meanwhile is not lost. */
export type AdminHidden = Readonly<Record<string, string>>;

export type AdminRecordArgs = Common &
  (
    | { readonly mode: 'read'; readonly row: AdminRow; /** Left out: this person can't, and no link is drawn. */ readonly editHref?: string; readonly removeHref?: string }
    | { readonly mode: 'edit' | 'add'; readonly row: AdminRow; readonly action: string; readonly cancelHref: string; readonly hidden: AdminHidden; /** A sentence for each refused field, by its key. */ readonly refusals?: Readonly<Record<string, string>> }
    | { readonly mode: 'remove'; readonly row: AdminRow; readonly action: string; readonly cancelHref: string; readonly hidden: AdminHidden }
  );

const hiddenInputs = (hidden: AdminHidden): string =>
  Object.entries(hidden).map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${esc(v)}">`).join('');

const line = (f: AdminField, row: AdminRow, words: AdminValueWords): string => {
  const text = fieldText(f, row, words);
  // <pre> drops a line break straight after its tag, so a value that begins with one gets another to be dropped.
  return `<div><dt>${esc(f.label)}</dt><dd>${f.kind === 'long' ? `<pre>${/^[\r\n]/.test(text) ? '\n' : ''}${text}</pre>` : text}</dd></div>`;
};

const link = (href: string | undefined, word: string, cls: string): string => (href === undefined ? '' : `<a class="${cls}" href="${esc(sitePath(href))}">${esc(word)}</a>`);

/** What a box of the form starts with. A new row has only what was typed before; a row being edited has every field, and null is an empty box. */
function boxValue(f: AdminField, row: AdminRow, adding: boolean): string {
  const value = adding && !Object.hasOwn(row, f.key) ? null : fieldValue(f, row);
  if (typeof value === 'boolean') throw new Error(`admin parts: ${f.key} takes text`);
  return value ?? '';
}

function input(f: AdminField, value: string, words: AdminRecordWords, refusal: string | undefined): string {
  const id = `adm-${f.key}`;
  const told = [f.hint ? `${id}-h` : '', refusal ? `${id}-r` : ''].filter(Boolean).join(' ');
  const attrs = `id="${esc(id)}" name="${esc(f.key)}"${f.required ? ' required' : ''}${told ? ` aria-describedby="${esc(told)}"` : ''}${refusal ? ' aria-invalid="true"' : ''}`;
  // A stored value the options don't know is offered as it stands, so saving the form never changes it to the first of them.
  const options = f.options && [...(f.required && value !== '' ? [] : [['', words.none] as const]), ...(value === '' || f.options.some(([v]) => v === value) ? [] : [[value, value] as const]), ...f.options];
  const box = options
    ? `<select ${attrs}>${options.map(([v, text]) => `<option value="${esc(v)}"${v === value ? ' selected' : ''}>${esc(text)}</option>`).join('')}</select>`
    : f.kind === 'long' || /[\r\n]/.test(value) // A one-line box drops line breaks, and saving would change the value.
      ? `<textarea ${attrs} rows="6">\n${esc(value)}</textarea>`
      : `<input ${attrs} type="text"${f.kind === 'number' ? ' inputmode="decimal"' : ''} autocomplete="off" value="${esc(value)}">`;
  return (
    `<div class="adm-line"><label for="${esc(id)}">${esc(f.label)}${f.required ? ` <span class="adm-mut">${esc(words.required)}</span>` : ''}</label>${box}` +
    `${f.hint ? `<p class="adm-mut" id="${esc(id)}-h">${esc(f.hint)}</p>` : ''}${refusal ? `<p class="adm-bad" id="${esc(id)}-r">${esc(refusal)}</p>` : ''}</div>`
  );
}

export function adminRecordReader(args: AdminRecordArgs): string {
  const { fields, words, row } = args;
  const read = (list: readonly AdminField[]): string => (list.length ? `<dl class="adm-record">${list.map((f) => line(f, row, words)).join('\n')}</dl>` : '');

  if (args.mode === 'read') {
    const links = link(args.editHref, words.edit, 'adm-add') + link(args.removeHref, words.remove, 'adm-remove');
    return `<section class="adm">${links ? `<div class="adm-bar">${links}</div>` : ''}${read(fields)}</section>`;
  }

  const form = (inner: string, button: string, cls: string): string =>
    `<form method="post" action="${esc(sitePath(args.action))}">${hiddenInputs(args.hidden)}${inner}<div class="adm-bar"><button class="${cls}">${esc(button)}</button>${link(args.cancelHref, words.cancel, '')}</div></form>`;

  if (args.mode === 'remove') return `<section class="adm"><p class="adm-bad">${esc(words.removeAsk)}</p>${read(fields)}${form('', words.removeYes, 'adm-remove')}</section>`;

  const adding = args.mode === 'add';
  const typed = fields.filter((f) => f.writable === 'always' || (adding && f.writable === 'create'));
  const masked = typed.find((f) => f.kind === 'masked');
  if (masked) throw new Error(`admin parts: ${masked.key} is masked and can't be typed here`);
  const clash = typed.find((f) => Object.hasOwn(args.hidden, f.key));
  if (clash) throw new Error(`admin parts: ${clash.key} is both a field and a hidden value`);
  const refusals = args.refusals ?? {};
  const inputs = typed.map((f) => input(f, boxValue(f, row, adding), words, Object.hasOwn(refusals, f.key) ? refusals[f.key] : undefined));
  // A refusal with no box of its own (a field drawn as text, or a hidden value like the row's version) is told at the top.
  const unboxed = Object.entries(refusals).filter(([key]) => !typed.some((f) => f.key === key));
  const why = unboxed.map(([key, told]) => `<p class="adm-bad">${esc(fields.find((f) => f.key === key)?.label ?? '')} ${esc(told)}</p>`).join('');
  const refused = Object.keys(refusals).length ? `<div role="alert"><p class="adm-bad">${esc(words.refused)}</p>${why}</div>` : '';
  return `<section class="adm">${refused}${adding ? '' : read(fields.filter((f) => !typed.includes(f)))}${form(inputs.join('\n'), words.save, 'adm-save')}</section>`;
}
