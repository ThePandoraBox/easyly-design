import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-accounts-paper.ts';
import type { J3AccountsPaperData } from '../parts/j3-accounts-paper.ts';
import { accountsPaper, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3AccountsPaperData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-accounts-paper',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-accounts-paper .data=${a.data} .wording=${a.wording}></em-j3-accounts-paper></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: accountsPaper, wording },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-accounts-paper')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-accounts-paper') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    const doc = part.querySelector('.doc');
    await expect([...part.querySelectorAll('th')].map((cell) => cell.textContent)).toEqual(['Account', 'Group', 'Balance', 'Last entry']);
    await expect([...part.querySelectorAll('tbody tr')].map((row) => row.children[0].textContent?.trim().replace(/\s+/g, ' ')).filter((_, i) => i % 2)).toEqual(['45,000.00 Debit', '1,00,250.50 Credit', '']);
    await expect(doc?.textContent?.trim()).toBe(part.textContent?.trim());
    // A printed page does not end between the two lines of an entry.
    await expect([...part.querySelectorAll('tbody tr')].map((row) => getComputedStyle(row).breakAfter === 'avoid')).toEqual([...part.querySelectorAll('tbody tr')].map((_, i) => i % 2 === 0));
    // No figure or name is cut off or runs out of its cell, at the width the test runs at.
    for (const cell of part.querySelectorAll('td')) await expect(cell.scrollWidth).toBeLessThanOrEqual(cell.clientWidth);
  },
};
