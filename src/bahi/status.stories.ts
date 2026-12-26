// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Status } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/status', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div>' + Status('lena', 'मिल गया', 'check') + ' ' + Status('dena', 'देना है') + ' ' + Status('warn', '19 दिन', 'clock') + ' ' + Status('n', 'लिखा') + '</div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.tag')).toHaveLength(4);
  },
};
