// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Button, Pair } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/single-column', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div class="solo"><div><div class="hero"><small>पार्टी 1</small><h2>आपका हिसाब</h2><small>आपको मिलेंगे</small><div class="amt">₹1,53,164</div><div class="acts">' + Button('पर्ची देखें') + '</div></div>' + Pair('गेहूं · 22 कट्टे', '₹96,400') + Pair('कुल', '₹1,53,164', 'tot') + '</div></div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('.hero .amt')?.textContent).toBe('₹1,53,164');
  },
};
