import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-bank-tiles.ts';
import type { J3BankTilesData } from '../parts/j3-bank-tiles.ts';
import { bankTiles, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3BankTilesData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-bank-tiles',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-bank-tiles .data=${a.data} .wording=${a.wording}></em-j3-bank-tiles></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: bankTiles, wording },
  play: async ({ canvasElement, args: { data } }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-bank-tiles')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-bank-tiles') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    const tiles = [...part.querySelectorAll('.tile')];
    await expect(tiles).toHaveLength(data.tiles.length + 1);
    await expect(tiles.filter((tile) => tile.querySelector('.dena')).map((tile) => tile.querySelector('span')?.textContent)).toEqual(['Test Bank A']);
    await expect(tiles[5].querySelector('b')?.textContent).toBe('7');
    // No figure or name is cut off or runs out of its cell, at the width the test runs at.
    for (const cell of part.querySelectorAll('.tile')) await expect(cell.scrollWidth).toBeLessThanOrEqual(cell.clientWidth);
  },
};
