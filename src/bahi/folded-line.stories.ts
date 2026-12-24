// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Choice, FoldedLine, FormRow } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/folded-line', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: FoldedLine(false, 'दलाली ₹0.2 प्रति मीटर', '') + FoldedLine(true, '7 दिन · हिंदी', FormRow('दिन', '<div class="pick">' + Choice('7 दिन', {}, true) + Choice('15 दिन', {}) + '</div>')),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect([...root.querySelectorAll('.more')].map((e) => e.getAttribute('aria-expanded'))).toEqual(['false', 'true']);
  },
};
