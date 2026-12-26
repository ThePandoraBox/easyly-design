import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-banks-settings.ts';
import type { J3BanksSettingsData } from '../parts/j3-banks-settings.ts';
import { banksSettings, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3BanksSettingsData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-banks-settings',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-banks-settings .data=${a.data} .wording=${a.wording}></em-j3-banks-settings></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: banksSettings, wording },
  play: async ({ canvasElement, args: { data } }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-banks-settings')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-banks-settings') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    await expect([...part.querySelectorAll('.card b')].map((name) => name.textContent)).toEqual(data.banks);
    await expect([...part.querySelectorAll('.card')].map((card) => card.querySelector('.tag') !== null)).toEqual([true, false, false]);
  },
};
