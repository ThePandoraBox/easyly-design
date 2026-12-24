// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Khata } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/khata', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: Khata(
      { t: 'लेना', c: 'lena', rows: [{ n: 'पार्टी 1', s: '30 दिन', a: '1,47,274' }, { n: 'पार्टी 2', s: '5 दिन', a: '1,07,592' }], f: '₹2,54,866' },
      { t: 'देना', c: 'dena', rows: [{ n: 'पार्टी 3', s: '2 दिन', a: '1,53,164' }], f: '₹1,53,164' },
    ),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect([...root.querySelectorAll('.kf')].map((e) => e.textContent)).toEqual(['जोड़₹2,54,866', 'जोड़₹1,53,164']);
  },
};
