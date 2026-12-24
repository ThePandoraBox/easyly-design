// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Note } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/note', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: Note('जॉब रेट नहीं मिला') + Note('यह नमूना है, कोई संदेश नहीं जाता', 1),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.note')).toHaveLength(2);
  },
};
