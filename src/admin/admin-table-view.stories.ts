import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { fields, rows, tableWords } from '../fixtures/admin-data.sample.ts';
import { adminTableView, askFrom, askHref, type AdminTableViewArgs } from '../parts/admin-table-view.ts';
import { drawn, framed } from './frame.ts';

const meta: Meta<AdminTableViewArgs> = { title: 'Admin/admin-table-view', render: (a) => framed(adminTableView(a)) };
export default meta;
type Story = StoryObj<AdminTableViewArgs>;

const args: AdminTableViewArgs = {
  title: 'Firms',
  fields,
  rows,
  rowCount: 8,
  href: '/admin/tables/firms',
  ask: { page: 2, pageSize: 3, sort: { key: 'name', down: false } },
  recordHref: (row) => `/admin/tables/firms/${String(row['id'])}`,
  addHref: '/admin/tables/firms/new',
  searchable: true,
  words: tableWords,
};

const hrefs = (root: ParentNode, at: string): (string | null)[] => [...root.querySelectorAll(at)].map((a) => a.getAttribute('href'));

export const Default: Story = {
  args,
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect([...root.querySelectorAll('thead th')].map((h) => h.textContent)).toEqual(['Firm ↑', 'State', 'Bills', 'Message key']);
    await expect(root.querySelector('thead th')?.getAttribute('aria-sort')).toBe('ascending');
    await expect(hrefs(root, 'thead a')).toEqual(['name', 'state', 'bills'].map((k) => `/admin/tables/firms?sort=${k === 'name' ? '-name' : k}`));
    await expect(root.querySelectorAll('tbody tr')).toHaveLength(3);
    // Drawn as text, never as markup; a secret is only said to be set.
    await expect(root.querySelector('tbody th')?.textContent).toBe(rows[0]!['name']);
    await expect(root.querySelector('tbody tr')?.textContent).toContain('set, hidden');
    await expect(hrefs(root, '.adm-pages a')).toEqual(['/admin/tables/firms?sort=name', '/admin/tables/firms?sort=name&page=3']);
    // Past the end, Previous goes to the last page.
    await expect(adminTableView({ ...args, rows: [], ask: { page: 500, pageSize: 3 } })).toContain('rel="prev" href="/admin/tables/firms?page=3"');
    // An address that was written is read back the same, and one a stranger typed asks for the first page.
    const ask = { page: 3, pageSize: 3, search: 'a & b', sort: { key: 'bills', down: true } };
    await expect(askFrom(new URL(askHref('/t', ask), 'https://site.test').searchParams, fields, 3)).toEqual(ask);
    await expect(askFrom(new URLSearchParams('sort=secret&page=0&q=+'), fields, 3)).toEqual({ page: 1, pageSize: 3 });
  },
};

export const Empty: Story = {
  args: { ...args, rows: [], rowCount: 0, ask: { page: 1, pageSize: 3, search: 'zz' }, words: { ...tableWords, pageLine: '0 firms' } },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('.adm-empty')?.textContent).toBe(tableWords.empty);
    await expect(root.querySelector<HTMLInputElement>('input[name=q]')?.value).toBe('zz');
    await expect(hrefs(root, '.adm-find a')).toEqual(['/admin/tables/firms']);
    await expect(root.querySelectorAll('.adm-pages a')).toHaveLength(0);
  },
};
