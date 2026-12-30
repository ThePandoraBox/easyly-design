import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-ledger.ts';
import type { J3Ledger, J3LedgerData } from '../parts/j3-ledger.ts';
import { ledger, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3LedgerData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-ledger',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-ledger .data=${a.data} .wording=${a.wording}></em-j3-ledger></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: ledger, wording },
  play: async ({ canvasElement, args: { data, wording } }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-ledger')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-ledger') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    const figures = [...part.querySelectorAll('tbody tr:nth-child(even)')].map((row) => [...row.children].map((cell) => cell.textContent?.trim()));
    await expect(figures).toEqual([
      ['', '', '5,000.00 Debit'],
      ['', '1,23,456.78', '1,18,456.78 Credit'],
      ['1,00,250.50', '', '18,206.28 Credit'],
      ['2,500.00', '', '15,706.28 Credit'],
    ]);
    await expect(part.querySelector('.big b')?.textContent).toContain(data.closing.text);
    await expect(part.querySelector('.empty')).toBeNull();
    // No figure or name is cut off or runs out of its cell, at the width the test runs at.
    for (const cell of part.querySelectorAll('td, th')) await expect(cell.scrollWidth).toBeLessThanOrEqual(cell.clientWidth);
    // A typed note that equals a wording key is drawn as typed. The story's own data goes back for the screenshot.
    const element = part as J3Ledger;
    element.data = { ...data, rows: [{ ...data.rows[0], particulars: { key: 'entry', params: { note: 'other' } } }] };
    element.wording = { ...wording, other: 'Elsewise' };
    await element.updateComplete;
    await expect([part.textContent?.includes('other'), part.textContent?.includes('Elsewise')]).toEqual([true, false]);
    element.data = data;
    element.wording = wording;
    await element.updateComplete;
  },
};
