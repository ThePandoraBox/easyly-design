// provenance: made up. Made-up words and figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect } from 'storybook/test';
import { Status } from '../../packages/design-kit/bahi/index.ts';
import { drawn } from './frame.ts';

type Args = { body: string };

// An empty theme leaves data-theme off, so the device's light or dark setting chooses.
const meta: Meta<Args> = { title: 'Bahi/device', render: ({ body }) => html`<bahi-frame .body=${body} .theme=${''}></bahi-frame>` };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div>' + Status('lena', 'मिल गया', 'check') + ' ' + Status('dena', 'देना है') + '</div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.tag')).toHaveLength(2);
    await expect(root.querySelector('[data-theme]')).toBeNull();
  },
};
