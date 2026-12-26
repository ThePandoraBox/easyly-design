// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { FormLine, FormSelect } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/form-line', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: FormSelect('पार्टी', 'par', 'p1', [['p1', 'पार्टी 1'], ['p2', 'पार्टी 2']]) + FormLine('मीटर', 'm', 6000, 1) + FormLine('जॉब रेट ₹', 'rate', '', 1, 'जैसे 13'),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector<HTMLInputElement>('#f-m')?.value).toBe('6000');
  },
};
