import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../parts/j3-voucher-paper.ts';
import type { J3VoucherPaperData } from '../parts/j3-voucher-paper.ts';
import { voucherPaper, wording } from '../fixtures/journey3.sample.ts';

type Args = { data: J3VoucherPaperData; wording: Record<string, string> };

const meta: Meta<Args> = {
  title: 'Journey3/j3-voucher-paper',
  render: (a) => html`<div class="em" data-theme="khet" data-scale="1" lang="en"><em-j3-voucher-paper .data=${a.data} .wording=${a.wording}></em-j3-voucher-paper></div>`,
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  args: { data: voucherPaper, wording },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('em-j3-voucher-paper')?.textContent).toMatch(/\w/));
    const part = canvasElement.querySelector('em-j3-voucher-paper') as HTMLElement;
    // A key without wording is drawn as the key, so none may be left in the text.
    await expect(part.textContent).not.toContain('j3-');
    const doc = part.querySelector('.doc');
    await expect(doc?.querySelector('h2')?.textContent).toBe('Test Firm A');
    await expect(doc?.querySelector('.ttl')?.textContent).toBe(wording['payment-title']);
    await expect(doc?.querySelector('.wd')?.textContent?.trim().split(/\s+/)).toEqual(['one', 'lakh', 'two', 'hundred', 'fifty', 'fifty', 'paise']);
    await expect(doc?.textContent?.trim()).toBe(part.textContent?.trim());
  },
};
