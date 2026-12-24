// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Choice, FormRow } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/choice', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: FormRow('दिन', '<div class="pick">' + Choice('आज', {}, true) + Choice('कल', {}) + Choice('25 दिस', {}) + '</div>'),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('[aria-pressed=true]')).toHaveLength(1);
  },
};
