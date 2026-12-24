// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { icon } from '../parts/icons.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/cloth-header', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div class="top"><span class="logo">' + icon('cloth') + '</span><div class="firm"><b>नमूना क्लॉथ एजेंसी</b><small>कपड़ा दलाल · नमूना मार्केट</small></div><div class="seg"><button class="on">दलाल</button><button>पार्टी</button></div></div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('.top .firm b')?.textContent).toBe('नमूना क्लॉथ एजेंसी');
  },
};
