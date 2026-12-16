import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/em-screen.ts';
import { screens } from '../fixtures/data.sample.ts';

type Args = { body: string; sheet?: string; extra?: string };

const meta: Meta<Args> = {
  title: 'Screens/role-farmer',
  render: (a) => html`<em-screen .body=${a.body} .sheet=${a.sheet ?? ''} .extra=${a.extra ?? ''}></em-screen>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { body: screens['role-farmer'] },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('.em')).not.toBeNull());
    await expect(canvasElement.querySelector('.hero')).not.toBeNull();
    await expect(canvasElement.querySelector('.top')).not.toBeNull();
  },
};
