// The table view: the rows of one table, a page at a time, as a fragment for a page. Sorting, filtering and paging are links and a
// form back to the same address, so it works with no script; the server that answers them does the work.
import { esc, fieldText, sitePath, type AdminField, type AdminRow, type AdminValueWords } from './admin-fields.ts';

export interface AdminTableWords extends AdminValueWords {
  readonly search: string;
  readonly searchButton: string;
  readonly clear: string;
  readonly add: string;
  readonly empty: string;
  readonly previous: string;
  readonly next: string;
  /** Drawn between the two page links, ready to show, like "Page 2 of 14, 338 rows". */
  readonly pageLine: string;
  /** The name of the page links for a screen reader. */
  readonly pages: string;
}

/** What the address asks for. The part draws it back; the server has already used it. */
export interface AdminTableAsk {
  readonly sort?: { readonly key: string; readonly down: boolean };
  /** From 1. */
  readonly page: number;
  readonly pageSize: number;
  readonly search?: string;
}

export interface AdminTableViewArgs {
  /** Drawn as the table's caption, and the name of its scrolling region. */
  readonly title: string;
  readonly fields: readonly AdminField[];
  /** This page's rows only. */
  readonly rows: readonly AdminRow[];
  /** The rows in all pages together. */
  readonly rowCount: number;
  /** The address of this view, with no query. */
  readonly href: string;
  readonly ask: AdminTableAsk;
  /** The address of a row's record. */
  readonly recordHref: (row: AdminRow) => string;
  /** The address of the empty form. Left out: nothing can be added, and no link is drawn. */
  readonly addHref?: string;
  /** False: no search box. */
  readonly searchable: boolean;
  readonly words: AdminTableWords;
}

/** The address that asks for this: only what differs from the first page in the table's own order is written. */
export function askHref(href: string, { sort, page, search }: Partial<AdminTableAsk>): string {
  const query = new URLSearchParams();
  if (search) query.set('q', search);
  if (sort) query.set('sort', (sort.down ? '-' : '') + sort.key);
  if (page && page > 1) query.set('page', String(page));
  const text = query.toString();
  return sitePath(href) + (text ? `?${text}` : '');
}

// HARDCODED: the longest search an address may carry; source: this part's own choice.
const SEARCH_MAX = 200;

/** Reads an address that askHref wrote. Anything else in it, typed by hand or by a stranger, is left out: a sort by a field that does not sort, a page that is no page. */
export function askFrom(query: URLSearchParams, fields: readonly AdminField[], pageSize: number): AdminTableAsk {
  const [, down, key] = /^(-?)(.*)$/.exec(query.get('sort') ?? '') ?? [];
  const page = query.get('page') ?? '';
  const search = query.get('q')?.trim().slice(0, SEARCH_MAX);
  return {
    page: /^[1-9]\d{0,6}$/.test(page) ? Number(page) : 1,
    pageSize,
    ...(key && fields.some((f) => f.sortable && f.key === key) ? { sort: { key, down: down === '-' } } : {}),
    ...(search ? { search } : {}),
  };
}

export function adminTableView(args: AdminTableViewArgs): string {
  const { title, fields, rows, rowCount, href, ask, recordHref, addHref, searchable, words } = args;
  const shown = fields.filter((f) => !f.recordOnly);

  const head = shown.map(({ key, label, kind, sortable }) => {
    const cls = kind === 'number' ? ' class="n"' : '';
    if (!sortable) return `<th scope="col"${cls}>${esc(label)}</th>`;
    // Up first, then down, then the table's own order again.
    const now = ask.sort?.key === key ? (ask.sort.down ? 'descending' : 'ascending') : undefined;
    const to = askHref(href, { search: ask.search, sort: now === 'descending' ? undefined : { key, down: now === 'ascending' } });
    const state = now ? ` aria-sort="${now}"` : '';
    return `<th scope="col"${cls}${state}><a href="${esc(to)}">${esc(label)}${now ? `<span aria-hidden="true"> ${now === 'ascending' ? '↑' : '↓'}</span>` : ''}</a></th>`;
  });

  const body = rows.map((row) => {
    const cells = shown.map((f, i) => {
      const text = fieldText(f, row, words);
      const cls = f.kind === 'number' ? ' class="n"' : '';
      // The link to the record always has something to read and press.
      if (i === 0) return `<th scope="row"${cls}><a href="${esc(sitePath(recordHref(row)))}">${text || esc(words.none)}</a></th>`;
      return `<td${cls}>${text}</td>`;
    });
    return `<tr>${cells.join('')}</tr>`;
  });

  const step = (word: string, page: number, can: boolean, rel: string): string =>
    can ? `<a rel="${rel}" href="${esc(askHref(href, { ...ask, page }))}">${esc(word)}</a>` : `<span class="adm-mut">${esc(word)}</span>`;

  const search = searchable
    ? `<form class="adm-find" role="search" method="get" action="${esc(sitePath(href))}"><label>${esc(words.search)} <input type="search" name="q" value="${esc(ask.search ?? '')}"></label>` +
      (ask.sort ? `<input type="hidden" name="sort" value="${esc((ask.sort.down ? '-' : '') + ask.sort.key)}">` : '') +
      `<button>${esc(words.searchButton)}</button>${ask.search ? `<a href="${esc(askHref(href, { sort: ask.sort }))}">${esc(words.clear)}</a>` : ''}</form>`
    : '';
  const add = addHref !== undefined ? `<a class="adm-add" href="${esc(sitePath(addHref))}">${esc(words.add)}</a>` : '';

  // From a page past the end, Previous goes to the last page that has rows.
  const last = Math.max(1, Math.ceil(rowCount / ask.pageSize));

  return `<section class="adm">${search || add ? `<div class="adm-bar">${search}${add}</div>` : ''}
<div class="adm-scroll" role="region" aria-label="${esc(title)}" tabindex="0"><table><caption>${esc(title)}</caption>
<thead><tr>${head.join('')}</tr></thead><tbody>${body.join('\n')}</tbody></table></div>
${rows.length ? '' : `<p class="adm-empty">${esc(words.empty)}</p>`}
<div class="adm-pages" role="group" aria-label="${esc(words.pages)}">${step(words.previous, Math.min(ask.page - 1, last), ask.page > 1, 'prev')}<span>${esc(words.pageLine)}</span>${step(words.next, ask.page + 1, ask.page * ask.pageSize < rowCount, 'next')}</div></section>`;
}
