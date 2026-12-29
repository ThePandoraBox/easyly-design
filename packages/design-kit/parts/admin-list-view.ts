// The list view: a list of things to open, one under another, as a fragment for a page. It draws the list of tables, and it is the
// phone's way to read a table's rows.
import { esc, sitePath } from './admin-fields.ts';

export interface AdminListEntry {
  readonly href: string;
  readonly title: string;
  /** Lines under the title, each a label and a value ready to show. */
  readonly facts?: readonly (readonly [label: string, value: string])[];
  /** Drawn at the end of the title's line, like a count of rows. */
  readonly end?: string;
}

export interface AdminListGroup {
  /** Left out: the entries stand under no heading. */
  readonly title?: string;
  readonly entries: readonly AdminListEntry[];
}

export interface AdminListViewArgs {
  /** The list's name for a screen reader. */
  readonly title: string;
  readonly groups: readonly AdminListGroup[];
  /** Drawn when no group has an entry. */
  readonly empty: string;
}

const entry = ({ href, title, facts = [], end }: AdminListEntry): string =>
  `<li><a href="${esc(sitePath(href))}"><span class="adm-t">${esc(title)}</span>${end === undefined ? '' : `<span class="adm-end">${esc(end)}</span>`}</a>` +
  `${facts.length ? `<dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}</li>`;

export function adminListView({ title, groups, empty }: AdminListViewArgs): string {
  const drawn = groups.filter((g) => g.entries.length);
  const lists = drawn.map((g) => {
    const name = g.title ?? title;
    return `${g.title === undefined ? '' : `<h2>${esc(g.title)}</h2>`}<ul class="adm-list" aria-label="${esc(name)}">${g.entries.map(entry).join('\n')}</ul>`;
  });
  return `<section class="adm">${lists.join('\n') || `<p class="adm-empty">${esc(empty)}</p>`}</section>`;
}
