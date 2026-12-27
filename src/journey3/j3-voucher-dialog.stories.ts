import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-voucher-dialog.ts';
import type { J3VoucherDialogData } from '../parts/j3-voucher-dialog.ts';
import { voucherDialog, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3VoucherDialogData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-voucher-dialog',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-voucher-dialog .data=${a.data} .wording=${a.wording}></em-j3-voucher-dialog></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: voucherDialog, wording },
  play: async ({ canvasElement, args: { data } }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-voucher-dialog')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-voucher-dialog') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    const chosen = [...part.querySelectorAll('.chip.on')].map((chip) => chip.textContent);
    await expect(chosen).toEqual([data.account, data.bankSide, wording[data.mode]]);
    await expect(part.querySelectorAll('.chip')).toHaveLength(data.accounts.length + data.banks.length + data.modes.length);
    await expect(part.querySelector('.sf b')?.textContent).toBe(data.amount);
    // A bank is chosen, so the sample says no reason against saving.
    await expect(part.querySelector('.note')).toBeNull();
  },
};
