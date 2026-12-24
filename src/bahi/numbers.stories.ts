// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Numbers } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/numbers', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: Numbers([
      { l: 'लेना', v: '₹3,37,149', s: '3 पार्टी', c: 'lena' },
      { l: 'देना', v: '₹2,49,154', s: '2 किसान', c: 'dena' },
      { l: 'आज', v: '18,400', s: 'मीटर' },
      { l: 'देर', v: '2', s: 'सौदे', c: 'warn' },
      { l: 'दलाली', v: '₹5,640', s: 'इस महीने' },
    ]),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.kpi')).toHaveLength(5);
  },
};
