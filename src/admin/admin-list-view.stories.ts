// provenance: made up. Made-up tables, firms and figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { adminListView, type AdminListViewArgs } from '../parts/admin-list-view.ts';
import { drawn, framed } from './frame.ts';

const meta: Meta<AdminListViewArgs> = { title: 'Admin/admin-list-view', render: (a) => framed(adminListView(a)) };
export default meta;

export const Default: StoryObj<AdminListViewArgs> = {
  args: {
    title: 'Tables',
    empty: 'No tables yet.',
    groups: [
      { title: 'Firms', entries: [{ href: '/admin/tables/firms', title: 'Firms & "sons"', end: '8 rows' }, { href: '/admin/tables/people', title: 'People', end: '31 rows' }] },
      { title: 'Nothing here', entries: [] },
      { title: 'Latest firm', entries: [{ href: '/admin/tables/firms/f-3', title: 'Sample firm three', facts: [['State', 'Active'], ['Bills', '65,628']] }] },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect([...root.querySelectorAll('h2')].map((h) => h.textContent)).toEqual(['Firms', 'Latest firm']);
    await expect([...root.querySelectorAll('li a')].map((a) => a.getAttribute('href'))).toEqual(['/admin/tables/firms', '/admin/tables/people', '/admin/tables/firms/f-3']);
    await expect(root.querySelector('.adm-t')?.textContent).toBe('Firms & "sons"');
    await expect([...root.querySelectorAll('dd')].map((d) => d.textContent)).toEqual(['Active', '65,628']);
    await expect(adminListView({ ...args, groups: [] })).toContain('No tables yet.');
  },
};
