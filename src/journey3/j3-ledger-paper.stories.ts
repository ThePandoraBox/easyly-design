import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-ledger-paper.ts';
import type { J3LedgerPaper, J3LedgerPaperData } from '../parts/j3-ledger-paper.ts';
import { ledgerPaper, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3LedgerPaperData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-ledger-paper',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-ledger-paper .data=${a.data} .wording=${a.wording}></em-j3-ledger-paper></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: ledgerPaper, wording },
  play: async ({ canvasElement, args: { data, wording } }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-ledger-paper')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-ledger-paper') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    const doc = part.querySelector('.doc');
    await expect([...part.querySelectorAll('th')].map((cell) => cell.textContent)).toEqual(['Date', 'Particulars', 'Debit', 'Credit', 'Balance']);
    await expect([...part.querySelectorAll('tbody tr')].map((row) => row.children[1].textContent?.trim()).filter((_, i) => i % 2)).toEqual(['', '1,23,456.78', '', '', '1,23,456.78']);
    await expect(doc?.querySelector('.wd')?.textContent?.trim().split(/\s+/)).toEqual(['fifteen', 'thousand', 'seven', 'hundred', 'six', 'twenty-eight', 'paise']);
    await expect(doc?.textContent?.trim()).toBe(part.textContent?.trim());
    // Every heading stands over its figures.
    const sides = (selector: string) => [...part.querySelectorAll(selector)].map((cell) => getComputedStyle(cell).textAlign.replace('-webkit-', ''));
    await expect(sides('thead th')).toEqual(sides('tbody tr:nth-child(-n+2) td'));
    // A printed page does not end between the two lines of an entry.
    await expect([...part.querySelectorAll('tbody tr')].map((row) => getComputedStyle(row).breakAfter === 'avoid')).toEqual([...part.querySelectorAll('tbody tr')].map((_, i) => i % 2 === 0));
    // No figure or name is cut off or runs out of its cell, at the width the test runs at.
    for (const cell of part.querySelectorAll('td')) await expect(cell.scrollWidth).toBeLessThanOrEqual(cell.clientWidth);
    // A typed note that equals a wording key is drawn as typed. The story's own data goes back for the screenshot.
    const element = part as J3LedgerPaper;
    element.data = data.map((s) => (s.section === 'table' ? { ...s, rows: [{ ...s.rows[0], particulars: { key: 'entry', params: { note: 'other' } } }] } : s));
    element.wording = { ...wording, other: 'Elsewise' };
    await element.updateComplete;
    await expect([part.textContent?.includes('other'), part.textContent?.includes('Elsewise')]).toEqual([true, false]);
    element.data = data;
    element.wording = wording;
    await element.updateComplete;
  },
};
