// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Button, Pair } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/draft', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div class="draft"><h4>यह समझा। जांच लें</h4>' + Pair('पार्टी', 'पार्टी 1') + Pair('मीटर', '6,000 मी.') + Pair('जॉब रेट', 'नहीं मिला', 'miss') + '<div class="acts">' + Button('बदलें', {}, 'pri') + Button('हटाएं') + '</div></div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('.kv.miss b')?.textContent).toBe('नहीं मिला');
  },
};
