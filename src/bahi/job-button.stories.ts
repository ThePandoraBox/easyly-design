// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { JobButton } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/job-button', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div class="dock">' + JobButton({ l: 'नया सौदा', i: 'plus', pri: 1 }) + JobButton({ l: 'माल की चाल', i: 'truck' }) + JobButton({ l: 'दलाली खाता', i: 'rupee' }) + JobButton({ l: 'रेट बुक', i: 'book' }) + '</div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.job.pri')).toHaveLength(1);
  },
};
