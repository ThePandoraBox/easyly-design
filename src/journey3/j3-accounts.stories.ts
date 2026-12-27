import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-accounts.ts';
import type { J3AccountsData } from '../parts/j3-accounts.ts';
import { accounts, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3AccountsData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-accounts',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-accounts .data=${a.data} .wording=${a.wording}></em-j3-accounts></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: accounts, wording },
  play: async ({ canvasElement, args: { data } }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-accounts')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-accounts') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    await expect(part.querySelector('.chip.on')?.textContent).toBe('Farmers 3');
    await expect(part.querySelectorAll('.chip')).toHaveLength(Object.keys(data.counts).length);
    await expect([...part.querySelectorAll('tbody td:first-child b')].map((name) => name.textContent)).toEqual(data.rows.map((r) => r.account));
    await expect(part.querySelector('tbody tr:nth-child(2) td.r')?.textContent).toContain('12,34,567.89');
    // No figure or name is cut off or runs out of its cell, at the width the test runs at.
    for (const cell of part.querySelectorAll('td, th')) await expect(cell.scrollWidth).toBeLessThanOrEqual(cell.clientWidth);
  },
};
