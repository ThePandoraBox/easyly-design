// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Button, FormLine, Popup } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/popup', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    // HARDCODED: 340px frame height so the whole popup is drawn; source: this story's own choice. The figures in body are made-up sample text.
    height: '340px', body: Popup({ t: 'नया सौदा', s: 'जो बोला वही लिखा', i: 'plus', b: FormLine('मीटर', 'pm', 6000, 1) + FormLine('जॉब रेट ₹', 'pr', 13, 1), f: '<div class="tot"><small>कुल</small><b>₹78,000</b></div>' + Button('लिखो', {}, 'pri big') }),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('[role=dialog]')?.getAttribute('aria-label')).toBe('नया सौदा');
  },
};
