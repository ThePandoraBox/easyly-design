// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Button } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/button', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div class="acts">' + Button('सौदा लिखो', {}, 'pri big', 'check') + Button('बदलें', {}, 'big') + '<button class="lnk">हटाएं</button></div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.btn.pri')).toHaveLength(1);
  },
};
